<?php
require_once __DIR__ . '/../backend/db.php';
require_once __DIR__ . '/../backend/auth_helper.php';

echo "======================================================================\n";
echo "TESTING SERVER-SIDE AUTHENTICATION & CRYPTOGRAPHIC TOKEN VERIFICATION\n";
echo "======================================================================\n\n";

$signingSecret = AuthHelper::getSigningSecret();

// 1. Legitimate Login Simulation
$nowMs = (int)(microtime(true) * 1000);
$signature = hash_hmac('sha256', "admin|{$nowMs}|hexalearn_admin", $signingSecret);
$validToken = "hl_sec_{$signature}_{$nowMs}";

$_SERVER['HTTP_AUTHORIZATION'] = "Bearer $validToken";
$validPass = AuthHelper::checkAdminAuth();
echo "1. Server-Generated Signed Token: " . ($validPass ? "PASS (Successfully Authenticated)" : "FAIL") . "\n";

// 2. Client-Forged Token (Attacker generated random signature without server secret)
$fakeSignature = substr(md5(uniqid()), 0, 16);
$forgedToken = "hl_sec_{$fakeSignature}_{$nowMs}";
$_SERVER['HTTP_AUTHORIZATION'] = "Bearer $forgedToken";
$forgedBlocked = !AuthHelper::checkAdminAuth();
echo "2. Client-Forged Token Check: " . ($forgedBlocked ? "PASS (Cryptographic signature check rejected forgery)" : "FAIL (Accepted fake token)") . "\n";

// 3. Expired Token (Valid signature but timestamp is 13 hours old)
$expiredMs = $nowMs - (13 * 3600 * 1000);
$expiredSig = hash_hmac('sha256', "admin|{$expiredMs}|hexalearn_admin", $signingSecret);
$expiredToken = "hl_sec_{$expiredSig}_{$expiredMs}";
$_SERVER['HTTP_AUTHORIZATION'] = "Bearer $expiredToken";
$expiredBlocked = !AuthHelper::checkAdminAuth();
echo "3. Expired Token Check (13 hours old): " . ($expiredBlocked ? "PASS (Rejected expired token)" : "FAIL (Accepted expired token)") . "\n";

// 4. Test auth.php execution directly
ob_start();
$_SERVER['REQUEST_METHOD'] = 'POST';
$_POST = [
    'action' => 'login',
    'usernameOrEmail' => 'hexalearn_admin',
    'password' => 'HexaLearn@2026#SecOps$Admin!'
];
require __DIR__ . '/../backend/api/auth.php';
$resLogin = ob_get_clean();

echo "4. auth.php Direct Login Execution: ";
if (strpos($resLogin, 'hl_sec_') !== false && strpos($resLogin, '"success":true') !== false) {
    echo "PASS (Returned success: true with signed token)\n";
} else {
    echo "FAIL: " . substr($resLogin, 0, 150) . "\n";
}
