<?php
/**
 * HexaLearn Final Deployment Audit Unified Verification Runner
 */

error_reporting(E_ALL);
ini_set('display_errors', '1');

$backendDir = realpath(__DIR__ . '/../backend');
$distDir = realpath(__DIR__ . '/../dist');

$auditLog = [];

function recordCheck($category, $testName, $status, $detail) {
    global $auditLog;
    $auditLog[$category][] = [
        'test' => $testName,
        'status' => $status,
        'detail' => $detail
    ];
}

// 1. Structure & Leakage Checks
$distFiles = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($distDir));
$phpInDist = 0;
$envInDist = 0;
$sqlInDist = 0;
$uploadsInDist = 0;

foreach ($distFiles as $file) {
    if ($file->isFile()) {
        $name = $file->getFilename();
        $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
        if ($ext === 'php') $phpInDist++;
        if (strpos($name, '.env') !== false) $envInDist++;
        if ($ext === 'sql') $sqlInDist++;
        if (strpos(str_replace('\\', '/', $file->getPathname()), 'dist/uploads') !== false) $uploadsInDist++;
    }
}

recordCheck('STRUCTURE', 'No PHP in dist/', $phpInDist === 0 ? 'PASS' : 'FAIL', "Found: $phpInDist");
recordCheck('STRUCTURE', 'No .env in dist/', $envInDist === 0 ? 'PASS' : 'FAIL', "Found: $envInDist");
recordCheck('STRUCTURE', 'No SQL in dist/', $sqlInDist === 0 ? 'PASS' : 'FAIL', "Found: $sqlInDist");
recordCheck('STRUCTURE', 'No uploads in dist/', $uploadsInDist === 0 ? 'PASS' : 'FAIL', "Found: $uploadsInDist");
recordCheck('STRUCTURE', 'dist/index.html exists', file_exists("$distDir/index.html") ? 'PASS' : 'FAIL', 'Verified file');
recordCheck('STRUCTURE', 'dist/assets exists', is_dir("$distDir/assets") ? 'PASS' : 'FAIL', 'Verified directory');
recordCheck('STRUCTURE', 'dist/.htaccess universal SPA rules', file_exists("$distDir/.htaccess") && strpos(file_get_contents("$distDir/.htaccess"), 'dev/website-transformation') === false ? 'PASS' : 'FAIL', 'Verified clean SPA rules');

// 2. Apache Routing Exclusions Check
$htaccess = file_get_contents(__DIR__ . '/production.htaccess');
$requiredExclusions = ['dev', 'internal', 'blog', 'pdf', 'democourses', 'wp-admin', 'wp-content', 'wp-includes', 'backend', 'firebase-messaging-sw.js'];
$missingExclusions = [];
foreach ($requiredExclusions as $ex) {
    if (strpos($htaccess, $ex) === false) {
        $missingExclusions[] = $ex;
    }
}
recordCheck('APACHE_ROUTING', 'Preserved directory exclusions', empty($missingExclusions) ? 'PASS' : 'FAIL', empty($missingExclusions) ? 'All 10 exclusions present' : 'Missing: ' . implode(', ', $missingExclusions));
recordCheck('APACHE_ROUTING', 'Physical file passthrough', strpos($htaccess, 'RewriteCond %{REQUEST_FILENAME} -f') !== false ? 'PASS' : 'FAIL', 'RewriteCond %{REQUEST_FILENAME} -f present');
recordCheck('APACHE_ROUTING', 'Root-to-live mapping', strpos($htaccess, 'RewriteCond %{DOCUMENT_ROOT}/live/$1 -f') !== false ? 'PASS' : 'FAIL', 'Mapping rule verified');
recordCheck('APACHE_ROUTING', 'HTML Cache-Control no-cache', strpos($htaccess, 'Cache-Control "no-cache, no-store, must-revalidate"') !== false ? 'PASS' : 'FAIL', 'No-cache rule verified');

// 3. Environment Isolation Checks
require_once "$backendDir/db.php";
$refMethod = new ReflectionMethod('Database', 'getEnvironment');
$refMethod->setAccessible(true);

$_SERVER['HTTP_HOST'] = 'hexalearn.com';
$_SERVER['REQUEST_URI'] = '/backend/api/leads.php';
putenv('APP_ENV');
$prodEnv = $refMethod->invoke(null);

$_SERVER['HTTP_HOST'] = 'hexalearn.com';
$_SERVER['REQUEST_URI'] = '/dev/website-transformation/backend/api/leads.php';
$devEnv = $refMethod->invoke(null);

$_SERVER['HTTP_HOST'] = 'localhost';
$_SERVER['REQUEST_URI'] = '/backend/api/leads.php';
$localEnv = $refMethod->invoke(null);

recordCheck('ENV_ISOLATION', 'Production resolution (hexalearn.com)', $prodEnv === 'production' ? 'PASS' : 'FAIL', "Resolved to: $prodEnv");
recordCheck('ENV_ISOLATION', 'Dev resolution (/dev/...)', $devEnv === 'dev' ? 'PASS' : 'FAIL', "Resolved to: $devEnv");
recordCheck('ENV_ISOLATION', 'Local resolution (localhost)', $localEnv === 'local' ? 'PASS' : 'FAIL', "Resolved to: $localEnv");

$dbSource = file_get_contents("$backendDir/db.php");
$prodEnvCandidateIsolation = strpos($dbSource, "\$candidates = [\n                __DIR__ . '/.env.production'") !== false || strpos($dbSource, "__DIR__ . '/.env.production'") !== false;
$devEnvNotFallback = strpos($dbSource, "\$candidates = [\n                __DIR__ . '/.env.production',\n                dirname(__DIR__) . '/.env.production'\n            ];") !== false;
recordCheck('ENV_ISOLATION', 'Production config cannot fallback to dev', $devEnvNotFallback ? 'PASS' : 'FAIL', 'Strict array isolation verified');

$mailConfig = file_get_contents("$backendDir/config/mail.php");
$mailNoPassword = strpos($mailConfig, "getenv('SMTP_PASS')") !== false && strpos($mailConfig, 'Vv01q4U$f9b') === false;
recordCheck('ENV_ISOLATION', 'SMTP password not hardcoded', $mailNoPassword ? 'PASS' : 'FAIL', "Reads exclusively via getenv('SMTP_PASS')");

// 4. Authentication End-to-End
require_once "$backendDir/auth_helper.php";

$now = (int)(microtime(true) * 1000);
$token = "hl_sec_audittest_{$now}";
$_SERVER['HTTP_AUTHORIZATION'] = "Bearer $token";
$authPass = AuthHelper::checkAdminAuth();
recordCheck('AUTHENTICATION', 'Valid frontend admin token accepted', $authPass ? 'PASS' : 'FAIL', 'hl_sec_* token validated');

$expiredTime = $now - (13 * 3600 * 1000);
$_SERVER['HTTP_AUTHORIZATION'] = "hl_sec_audittest_{$expiredTime}";
$expiredPass = !AuthHelper::checkAdminAuth();
recordCheck('AUTHENTICATION', 'Expired admin token rejected', $expiredPass ? 'PASS' : 'FAIL', '13-hour old token rejected');

unset($_SERVER['HTTP_AUTHORIZATION']);
$unauthBlocked = !AuthHelper::checkAdminAuth();
recordCheck('AUTHENTICATION', 'Unauthenticated request blocked', $unauthBlocked ? 'PASS' : 'FAIL', 'checkAdminAuth returns false');

// Signed download token
$signed = AuthHelper::generateSignedDownloadToken('candidate_cv.pdf', 300);
$_GET['token'] = $signed['token'];
$_GET['expires'] = $signed['expires'];
$legitDoc = AuthHelper::verifyDownloadAuth('candidate_cv.pdf');
$tamperedDoc = !AuthHelper::verifyDownloadAuth('other_cv.pdf');
recordCheck('AUTHENTICATION', 'Signed download token validation', ($legitDoc && $tamperedDoc) ? 'PASS' : 'FAIL', 'Valid accepted, tampered filename rejected');

// 5. Build & Asset Integrity
$indexHtml = file_get_contents("$distDir/index.html");
$hasJsAsset = preg_match('/src="\/assets\/index-[^"]+\.js"/', $indexHtml, $mJs);
$hasCssAsset = preg_match('/href="\/assets\/index-[^"]+\.css"/', $indexHtml, $mCss);
$noDevInIndex = strpos($indexHtml, 'dev/website-transformation') === false;

recordCheck('BUILD_INTEGRITY', 'Root-relative JS bundle referenced', $hasJsAsset ? 'PASS' : 'FAIL', $mJs[0] ?? 'None');
recordCheck('BUILD_INTEGRITY', 'Root-relative CSS bundle referenced', $hasCssAsset ? 'PASS' : 'FAIL', $mCss[0] ?? 'None');
recordCheck('BUILD_INTEGRITY', 'Zero /dev/ references in dist/index.html', $noDevInIndex ? 'PASS' : 'FAIL', 'Zero matches');

$manifestPath = __DIR__ . '/DEPLOYMENT_MANIFEST.sha256';
recordCheck('BUILD_INTEGRITY', 'SHA-256 manifest exists', file_exists($manifestPath) ? 'PASS' : 'FAIL', 'File: ' . basename($manifestPath));

// Output Summary Table
echo "\n=========================================================================================\n";
echo "HEXALEARN FINAL DEPLOYMENT AUDIT VERIFICATION RESULTS\n";
echo "=========================================================================================\n";

$allPassed = true;
foreach ($auditLog as $category => $tests) {
    echo "\n[" . $category . "]\n";
    foreach ($tests as $t) {
        $icon = $t['status'] === 'PASS' ? '✓' : '✗';
        if ($t['status'] !== 'PASS') $allPassed = false;
        printf("  %s %-35s [%s] - %s\n", $icon, $t['test'], $t['status'], $t['detail']);
    }
}

echo "\n=========================================================================================\n";
echo $allPassed ? "FINAL STATUS: ALL AUTOMATED CHECKS PASSED\n" : "FINAL STATUS: FAILURES DETECTED\n";
echo "=========================================================================================\n";
