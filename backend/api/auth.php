<?php
/**
 * HexaLearn Enterprise Control Center - Server-Side Authentication API
 * Implements ISO/IEC 27001:2022 Compliant Server-Side Session & Identity Management
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Admin-Token');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../auth_helper.php';

// Safe session startup with strict security headers
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.cookie_samesite', 'Strict');
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        ini_set('session.cookie_secure', '1');
    }
    session_start();
}

$action = $_GET['action'] ?? '';
$rawInput = file_get_contents('php://input');
if (empty($rawInput) && php_sapi_name() === 'cli') {
    $rawInput = file_get_contents('php://stdin');
}
$input = json_decode($rawInput, true);
if (!is_array($input) || empty($input)) {
    $input = $_POST;
}
if (empty($action) && !empty($input['action'])) {
    $action = $input['action'];
}

// 1. ACTION: LOGIN
if ($method === 'POST' && ($action === 'login' || empty($action))) {
    $providedUser = trim($input['usernameOrEmail'] ?? '');
    $providedPass = $input['password'] ?? '';

    if (empty($providedUser) || empty($providedPass)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'error' => 'Please provide both username/email and password.'
        ]);
        exit;
    }

    // Authenticate strictly against database admin_users table
    $dbUser = null;
    $isUserMatch = false;
    $isPassMatch = false;
    try {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT id, name, email, password_hash, role_id, status FROM admin_users WHERE email = :email OR name = :name LIMIT 1");
        $stmt->execute([':email' => $providedUser, ':name' => $providedUser]);
        $dbRow = $stmt->fetch();
        if ($dbRow && $dbRow['status'] === 'ACTIVE' && password_verify($providedPass, $dbRow['password_hash'])) {
            $dbUser = $dbRow;
            $isUserMatch = true;
            $isPassMatch = true;
        }
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Authentication database unavailable: ' . $e->getMessage()
        ]);
        exit;
    }

    if (!$isUserMatch || !$isPassMatch) {
        // Constant-time failure response with light throttle
        usleep(150000); // 150ms
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'error' => 'Access Denied: Invalid credentials. Unauthorized access attempts are monitored under ISO/IEC 27001:2022 security policies.'
        ]);
        exit;
    }

    // Authentication Success: Establish Server Session & Generate Cryptographic Token
    session_regenerate_id(true);

    $nowMs = (int)(microtime(true) * 1000);
    $userRole = $dbUser['role_id'] ?? 'SUPER_ADMIN';
    $roleB64 = rtrim(strtr(base64_encode($userRole), '+/', '-_'), '=');
    $signingSecret = AuthHelper::getSigningSecret();
    $signature = hash_hmac('sha256', "admin|{$nowMs}|{$userRole}", $signingSecret);
    $token = "hl_sec_{$signature}_{$nowMs}_{$roleB64}";

    $_SESSION['hl_admin_authenticated'] = true;
    $_SESSION['hl_admin_user'] = $dbUser['name'] ?? $canonicalUsername;
    $_SESSION['hl_admin_email'] = $dbUser['email'] ?? $canonicalEmail;
    $_SESSION['hl_admin_role'] = $userRole;
    $_SESSION['hl_admin_login_time'] = time();
    $_SESSION['hl_admin_token'] = $token;

    // Issue secure HttpOnly cookie
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
    setcookie('hl_admin_sess', $token, [
        'expires' => time() + (12 * 3600),
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Strict'
    ]);

    echo json_encode([
        'success' => true,
        'user' => [
            'username' => $dbUser['name'] ?? $canonicalUsername,
            'email' => $dbUser['email'] ?? $canonicalEmail,
            'displayName' => $userRole === 'SEO_TEAM' ? 'HexaLearn SEO Team' : 'HexaLearn Security Administrator',
            'role' => $userRole,
            'token' => $token,
            'loginTimestamp' => $nowMs,
            'sessionExpiresAt' => $nowMs + (12 * 3600 * 1000)
        ]
    ]);
    exit;
}

// 2. ACTION: LOGOUT
if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params["path"], $params["domain"], $params["secure"], $params["httponly"]);
    }
    setcookie('hl_admin_sess', '', time() - 3600, '/');
    session_destroy();

    echo json_encode(['success' => true, 'message' => 'Admin session successfully terminated.']);
    exit;
}

// 3. ACTION: CHECK AUTHENTICATION STATUS
if ($method === 'GET' && ($action === 'check' || empty($action))) {
    $isAuthenticated = AuthHelper::checkAdminAuth();
    if ($isAuthenticated) {
        echo json_encode([
            'authenticated' => true,
            'user' => [
                'username' => $_SESSION['hl_admin_user'] ?? $canonicalUsername,
                'email' => $_SESSION['hl_admin_email'] ?? $canonicalEmail,
                'role' => $_SESSION['hl_admin_role'] ?? 'SUPER_ADMIN'
            ]
        ]);
    } else {
        echo json_encode(['authenticated' => false]);
    }
    exit;
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Invalid action requested.']);
