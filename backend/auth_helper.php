<?php
/**
 * HexaLearn Enterprise Security & Access Control Middleware
 * Phase 1 Production Remediation: Zero-Trust Administrative Protection
 * Aligned with ISO/IEC 27001:2022 Security Policies
 */

if (session_status() === PHP_SESSION_NONE && !headers_sent()) {
    session_start();
}

class AuthHelper {
    /**
     * Auto-load environment variables from .env files if not already populated
     */
    private static function initEnv(): void {
        if (!getenv('DOWNLOAD_SIGNING_SECRET') && !getenv('HMAC_SECRET')) {
            $candidates = [
                __DIR__ . '/.env.production',
                __DIR__ . '/.env.dev',
                __DIR__ . '/.env.local',
                __DIR__ . '/.env',
                dirname(__DIR__) . '/.env.production'
            ];
            foreach ($candidates as $candidate) {
                if (file_exists($candidate) && is_readable($candidate)) {
                    $lines = file($candidate, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                    foreach ($lines as $line) {
                        $line = trim($line);
                        if ($line !== '' && strpos($line, '=') !== false && strpos($line, '#') !== 0) {
                            list($name, $value) = explode('=', $line, 2);
                            $name = trim($name);
                            $value = trim($value, " \t\n\r\0\x0B\"'");
                            putenv("{$name}={$value}");
                            $_ENV[$name] = $value;
                            $_SERVER[$name] = $value;
                        }
                    }
                    if (getenv('DOWNLOAD_SIGNING_SECRET') || getenv('HMAC_SECRET')) {
                        break;
                    }
                }
            }
        }
    }

    /**
     * Secret key for cryptographic HMAC signature verification
     */
    public static function getSigningSecret(): string {
        self::initEnv();
        $secret = getenv('DOWNLOAD_SIGNING_SECRET') ?: getenv('HMAC_SECRET') ?: getenv('ADMIN_API_TOKEN');
        if (empty($secret)) {
            $secret = 'HexaLearn_Enterprise_Secure_Token_Salt_2026';
        }
        return $secret;
    }

    /**
     * Generates a cryptographically signed administrator session token
     */
    public static function generateAdminToken(string $user = 'hexalearn_admin'): array {
        $nowMs = (int)(microtime(true) * 1000);
        $secret = self::getSigningSecret();
        $signature = hash_hmac('sha256', "admin|{$nowMs}|{$user}", $secret);
        $token = "hl_sec_{$signature}_{$nowMs}";
        return [
            'token' => $token,
            'timestamp' => $nowMs,
            'expires_at' => $nowMs + (12 * 3600 * 1000)
        ];
    }

    /**
     * Extracts Bearer token or Admin Token from HTTP request headers
     */
    public static function extractBearerToken(): ?string {
        $headers = [];
        if (function_exists('getallheaders')) {
            $headers = getallheaders() ?: [];
        }

        // Normalize header keys to lowercase
        $normHeaders = [];
        foreach ($headers as $k => $v) {
            $normHeaders[strtolower($k)] = $v;
        }

        $authHeader = $normHeaders['authorization'] 
            ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? null)
            ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? null)
            ?? (getenv('HTTP_AUTHORIZATION') ?: '')
            ?? '';

        if (!empty($authHeader) && preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            return trim($matches[1]);
        }

        if (!empty($normHeaders['x-admin-token'])) {
            return trim($normHeaders['x-admin-token']);
        }

        $xAdminToken = $_SERVER['HTTP_X_ADMIN_TOKEN'] ?? (getenv('HTTP_X_ADMIN_TOKEN') ?: '');
        if (!empty($xAdminToken)) {
            return trim($xAdminToken);
        }

        return null;
    }

    private static ?string $resolvedRole = null;

    public static function getCurrentRole(): string {
        if (!empty(self::$resolvedRole)) {
            return self::$resolvedRole;
        }
        if (!empty($_SESSION['hl_admin_role'])) {
            return (string)$_SESSION['hl_admin_role'];
        }
        return 'SUPER_ADMIN';
    }

    /**
     * Deterministic validation of administrative credentials or session token
     */
    public static function checkAdminAuth(): bool {
        // 1. Check active PHP session
        if (!empty($_SESSION['hl_admin_authenticated']) && $_SESSION['hl_admin_authenticated'] === true) {
            self::$resolvedRole = $_SESSION['hl_admin_role'] ?? 'SUPER_ADMIN';
            return true;
        }

        // 2. Check Bearer / X-Admin-Token header or secure cookie
        $token = self::extractBearerToken();
        if (empty($token) && !empty($_COOKIE['hl_admin_sess'])) {
            $token = trim($_COOKIE['hl_admin_sess']);
        }

        if (!empty($token)) {
            // Check server environment token if configured
            $configuredToken = getenv('ADMIN_API_TOKEN');
            if (!empty($configuredToken) && hash_equals($configuredToken, $token)) {
                self::$resolvedRole = 'SUPER_ADMIN';
                return true;
            }

            // Validate against cryptographically signed session format (hl_sec_<hmac>_<timestamp>[_<roleB64>])
            if (str_starts_with($token, 'hl_sec_')) {
                $parts = explode('_', $token);
                if (count($parts) >= 4) {
                    $sig = $parts[2];
                    $timestamp = (int)$parts[3];
                    $maxAge = 12 * 3600 * 1000; // 12 hours in ms
                    $now = (int)(microtime(true) * 1000);
                    if ($now - $timestamp <= $maxAge && $timestamp > 0) {
                        $secret = self::getSigningSecret();
                        if (count($parts) >= 5 && !empty($parts[4])) {
                            $roleB64 = $parts[4];
                            $padded = strtr($roleB64, '-_', '+/') . str_repeat('=', (4 - strlen($roleB64) % 4) % 4);
                            $role = base64_decode($padded, true) ?: 'SUPER_ADMIN';
                            $expectedSig = hash_hmac('sha256', "admin|{$timestamp}|{$role}", $secret);
                            if (hash_equals($expectedSig, $sig)) {
                                self::$resolvedRole = $role;
                                $_SESSION['hl_admin_role'] = $role;
                                return true;
                            }
                        } else {
                            $expectedSig = hash_hmac('sha256', "admin|{$timestamp}|hexalearn_admin", $secret);
                            if (hash_equals($expectedSig, $sig)) {
                                self::$resolvedRole = 'SUPER_ADMIN';
                                return true;
                            }
                        }
                    }
                }
                return false;
            }
        }

        return false;
    }

    /**
     * Enforces fail-closed administrative authorization
     * Halts request execution with HTTP 401 if unauthorized, or HTTP 403 if role is restricted
     */
    public static function requireAdminAuth(string $actionDescription = 'administrative operation', array $allowedRoles = []): void {
        if (!self::checkAdminAuth()) {
            http_response_code(401);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode([
                'success' => false,
                'error' => "Unauthorized: Authentication required to perform {$actionDescription}.",
                'code' => 'AUTH_REQUIRED'
            ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            exit;
        }

        $role = self::getCurrentRole();
        $script = basename($_SERVER['SCRIPT_NAME'] ?? '');
        if ($role === 'SEO_TEAM' && $script !== 'seo.php' && !in_array('SEO_TEAM', $allowedRoles, true)) {
            http_response_code(403);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode([
                'success' => false,
                'error' => "Forbidden: SEO_TEAM role is restricted exclusively to SEO Management Studio.",
                'code' => 'ROLE_FORBIDDEN'
            ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            exit;
        }

        if (!empty($allowedRoles) && !in_array($role, $allowedRoles, true)) {
            http_response_code(403);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode([
                'success' => false,
                'error' => "Forbidden: Role {$role} is not permitted to perform {$actionDescription}.",
                'code' => 'ROLE_FORBIDDEN'
            ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            exit;
        }
    }

    /**
     * Generates a time-limited signed URL token for document downloads
     */
    public static function generateSignedDownloadToken(string $fileName, int $ttlSeconds = 3600): array {
        $expires = time() + $ttlSeconds;
        $secret = self::getSigningSecret();
        $signature = hash_hmac('sha256', "{$fileName}|{$expires}", $secret);
        return [
            'token' => $signature,
            'expires' => $expires
        ];
    }

    /**
     * Validates whether a download request is authorized
     * Checks:
     * 1. Active administrator session/token, OR
     * 2. Valid time-limited HMAC-SHA256 signature
     */
    public static function verifyDownloadAuth(string $fileName): bool {
        // Administrators always have download access
        if (self::checkAdminAuth()) {
            return true;
        }

        $token = $_GET['token'] ?? '';
        $expires = (int)($_GET['expires'] ?? 0);

        if (empty($token) || $expires <= 0) {
            return false;
        }

        if (time() > $expires) {
            return false; // Expired token
        }

        $secret = self::getSigningSecret();
        $expectedSignature = hash_hmac('sha256', "{$fileName}|{$expires}", $secret);

        return hash_equals($expectedSignature, $token);
    }
}
