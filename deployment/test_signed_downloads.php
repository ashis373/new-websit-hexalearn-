<?php
require_once __DIR__ . '/../backend/auth_helper.php';

echo "Testing Signed Download Token Security & Forgery Resistance:\n";

// 1. Generate legitimate token for resume_123.pdf with 60s TTL
$fileName = 'resume_123.pdf';
$signed = AuthHelper::generateSignedDownloadToken($fileName, 60);

$_GET['token'] = $signed['token'];
$_GET['expires'] = $signed['expires'];

// Test A: Legitimate token validation
$legit = AuthHelper::verifyDownloadAuth($fileName);
echo "1. Legitimate signed token: " . ($legit ? "PASS (Accepted)" : "FAIL") . "\n";

// Test B: Tampered file name (attacker tries to access salary.pdf with resume_123.pdf token)
$tampered = AuthHelper::verifyDownloadAuth('salary.pdf');
echo "2. Tampered file parameter: " . (!$tampered ? "PASS (Rejected forgery)" : "FAIL (Allowed tampered file)") . "\n";

// Test C: Tampered expiration (attacker extends expiry to year 2030)
$_GET['expires'] = time() + 315360000;
$tamperedExpiry = AuthHelper::verifyDownloadAuth($fileName);
echo "3. Tampered expiry parameter: " . (!$tamperedExpiry ? "PASS (Rejected forged expiry)" : "FAIL (Allowed tampered expiry)") . "\n";

// Test D: Expired token (expires 10 seconds ago)
$expiredToken = AuthHelper::generateSignedDownloadToken($fileName, -10);
$_GET['token'] = $expiredToken['token'];
$_GET['expires'] = $expiredToken['expires'];
$expired = AuthHelper::verifyDownloadAuth($fileName);
echo "4. Expired token validation: " . (!$expired ? "PASS (Rejected expired token)" : "FAIL (Allowed expired token)") . "\n";

// Test E: Random forged signature
$_GET['token'] = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
$_GET['expires'] = time() + 3600;
$forged = AuthHelper::verifyDownloadAuth($fileName);
echo "5. Arbitrary forged HMAC hash: " . (!$forged ? "PASS (Rejected invalid hash)" : "FAIL (Allowed arbitrary hash)") . "\n";
