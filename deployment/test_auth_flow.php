<?php
require_once __DIR__ . '/../backend/auth_helper.php';

echo "Testing End-to-End Admin Authentication Flow:\n";

// 1. Generate token exactly matching frontend adminAuth.ts
$now = (int)(microtime(true) * 1000);
$random = substr(md5(uniqid()), 0, 8);
$token = "hl_sec_{$random}_{$now}";

echo "1. Generated frontend session token: $token\n";

$_SERVER['HTTP_AUTHORIZATION'] = "Bearer $token";
$valid = AuthHelper::checkAdminAuth();
echo "2. Backend check with Authorization: Bearer token -> " . ($valid ? "PASS (Accepted)" : "FAIL") . "\n";

// Test with X-Admin-Token header
unset($_SERVER['HTTP_AUTHORIZATION']);
$_SERVER['HTTP_X_ADMIN_TOKEN'] = $token;
$validX = AuthHelper::checkAdminAuth();
echo "3. Backend check with X-Admin-Token header -> " . ($validX ? "PASS (Accepted)" : "FAIL") . "\n";

// Test with expired token (13 hours ago)
$expiredTime = $now - (13 * 3600 * 1000);
$expiredToken = "hl_sec_{$random}_{$expiredTime}";
$_SERVER['HTTP_X_ADMIN_TOKEN'] = $expiredToken;
$expiredCheck = AuthHelper::checkAdminAuth();
echo "4. Backend check with expired token (13 hours old) -> " . (!$expiredCheck ? "PASS (Rejected)" : "FAIL (Accepted expired token)") . "\n";

// Test with server configured ADMIN_API_TOKEN
$secretToken = 'my_super_secret_hostinger_admin_token_2026';
putenv("ADMIN_API_TOKEN=$secretToken");
$_SERVER['HTTP_X_ADMIN_TOKEN'] = $secretToken;
$envTokenCheck = AuthHelper::checkAdminAuth();
echo "5. Backend check with environment ADMIN_API_TOKEN -> " . ($envTokenCheck ? "PASS (Accepted)" : "FAIL") . "\n";

// Test with invalid token
$_SERVER['HTTP_X_ADMIN_TOKEN'] = 'random_fake_token_123';
$invalidCheck = AuthHelper::checkAdminAuth();
echo "6. Backend check with forged random token -> " . (!$invalidCheck ? "PASS (Rejected)" : "FAIL (Accepted fake token)") . "\n";
