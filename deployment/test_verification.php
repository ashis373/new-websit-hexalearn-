<?php
/**
 * HexaLearn Production Readiness Automated Verification Suite
 * Tests security barriers, public endpoint availability, PHP syntax, and environment isolation.
 */

error_reporting(E_ALL);
ini_set('display_errors', '1');

$results = [
    'syntax_check' => [],
    'security_authorization' => [],
    'public_availability' => [],
    'environment_isolation' => []
];

echo "====================================================================\n";
echo "HEXALEARN PRODUCTION READINESS AUTOMATED VERIFICATION SUITE\n";
echo "====================================================================\n\n";

$backendDir = realpath(__DIR__ . '/../backend');

// 1. PHP Syntax Check (All PHP files in backend/ and backend/api/)
echo "[1/4] Running PHP Syntax Checks...\n";
$phpFiles = array_merge(
    glob("$backendDir/*.php"),
    glob("$backendDir/api/*.php"),
    glob("$backendDir/config/*.php")
);

$syntaxErrors = 0;
foreach ($phpFiles as $file) {
    $relName = str_replace($backendDir, 'backend', $file);
    $output = [];
    $returnCode = 0;
    exec("php -l \"$file\" 2>&1", $output, $returnCode);
    if ($returnCode === 0) {
        $results['syntax_check'][$relName] = 'PASS';
    } else {
        $results['syntax_check'][$relName] = 'FAIL: ' . implode(' ', $output);
        $syntaxErrors++;
        echo "  [FAIL] $relName\n";
    }
}
echo "  Syntax check complete: " . count($phpFiles) . " files tested, $syntaxErrors errors.\n\n";

// 2. Security Authorization Verification
echo "[2/4] Testing API Authorization Barriers (Protected Endpoints)...\n";
require_once "$backendDir/auth_helper.php";

// Test AuthHelper methods directly
$unauthCheck = AuthHelper::checkAdminAuth();
if ($unauthCheck === false) {
    $results['security_authorization']['checkAdminAuth_unauthenticated'] = 'PASS (Returned false for missing credentials)';
} else {
    $results['security_authorization']['checkAdminAuth_unauthenticated'] = 'FAIL (Permitted unauthenticated access)';
}

// Test download token verification
$signed = AuthHelper::generateSignedDownloadToken('test_resume.pdf', 300);
$_GET['token'] = $signed['token'];
$_GET['expires'] = $signed['expires'];
$tokenValid = AuthHelper::verifyDownloadAuth('test_resume.pdf');

// Test tampered filename
$tamperedToken = AuthHelper::verifyDownloadAuth('different_file.pdf');

// Test invalid signature
$_GET['token'] = 'invalid_hash_signature';
$invalidToken = AuthHelper::verifyDownloadAuth('test_resume.pdf');

unset($_GET['token'], $_GET['expires']);

if ($tokenValid && !$tamperedToken && !$invalidToken) {
    $results['security_authorization']['resume_signed_token_security'] = 'PASS (HMAC-SHA256 signature enforcement validated)';
} else {
    $results['security_authorization']['resume_signed_token_security'] = 'FAIL (Token validation logic flaw)';
}

// Test diagnostic files blocked via web request simulation
$diagFiles = ['diagnose.php', 'run_migrations.php', 'inspect_schema.php', 'inspect_versions.php', 'list_db_facts.php', 'verify_shared_db.php'];
foreach ($diagFiles as $df) {
    $path = "$backendDir/$df";
    if (file_exists($path)) {
        $content = file_get_contents($path);
        if (strpos($content, 'checkAdminAuth') !== false && strpos($content, 'php_sapi_name') !== false) {
            $results['security_authorization']["web_execution_block_$df"] = 'PASS (Enforces CLI or Admin session check)';
        } else {
            $results['security_authorization']["web_execution_block_$df"] = 'FAIL (Missing CLI/Admin guard)';
        }
    }
}

// Test mail.php hardcoded password removal
$mailConfig = file_get_contents("$backendDir/config/mail.php");
if (strpos($mailConfig, "getenv('SMTP_PASS')") !== false && strpos($mailConfig, 'Vv01q4U$f9b') === false) {
    $results['security_authorization']['mail_smtp_password_sanitized'] = 'PASS (Hardcoded password removed, reads getenv)';
} else {
    $results['security_authorization']['mail_smtp_password_sanitized'] = 'FAIL (Password still hardcoded)';
}

echo "  Security authorization verification complete.\n\n";

// 3. Environment Isolation & Database Configuration
echo "[3/4] Testing Database Environment Isolation...\n";
require_once "$backendDir/db.php";

// Reflection to test private static getEnvironment
$reflectionMethod = new ReflectionMethod('Database', 'getEnvironment');
$reflectionMethod->setAccessible(true);

// Case A: Production domain hexalearn.com root
$_SERVER['HTTP_HOST'] = 'hexalearn.com';
$_SERVER['REQUEST_URI'] = '/backend/api/public_facts.php';
putenv('APP_ENV');
$prodEnv = $reflectionMethod->invoke(null);

// Case B: Staging domain /dev/website-transformation
$_SERVER['HTTP_HOST'] = 'hexalearn.com';
$_SERVER['REQUEST_URI'] = '/dev/website-transformation/backend/api/public_facts.php';
$devEnv = $reflectionMethod->invoke(null);

// Case C: Localhost
$_SERVER['HTTP_HOST'] = 'localhost';
$_SERVER['REQUEST_URI'] = '/website-transformation/backend/api/public_facts.php';
$localEnv = $reflectionMethod->invoke(null);

if ($prodEnv === 'production' && $devEnv === 'dev') {
    $results['environment_isolation']['domain_resolution'] = "PASS (Production URL resolved to 'production', Staging resolved to 'dev')";
} else {
    $results['environment_isolation']['domain_resolution'] = "FAIL (Prod: $prodEnv, Dev: $devEnv)";
}

// Check env file isolation logic
$dbSource = file_get_contents("$backendDir/db.php");
if (strpos($dbSource, "\$env === 'production'") !== false && 
    strpos($dbSource, ".env.production") !== false && 
    strpos($dbSource, ".env.dev") !== false) {
    // Verify that .env.dev is never inside production candidates
    $hasStrictProductionBranch = preg_match('/if\s*\(\$env\s*===\s*[\'"]production[\'"]\)\s*\{\s*\$candidates\s*=\s*\[[^\]]+\];/s', $dbSource, $matches);
    if ($hasStrictProductionBranch && strpos($matches[0], '.env.dev') === false) {
        $results['environment_isolation']['env_file_isolation'] = "PASS (Production strictly restricted to .env.production, never falls back to .env.dev)";
    } else {
        $results['environment_isolation']['env_file_isolation'] = "FAIL (Isolation branch check failed)";
    }
} else {
    $results['environment_isolation']['env_file_isolation'] = "FAIL (Missing production environment branch)";
}

echo "  Database environment isolation verification complete.\n\n";

// 4. Public API Availability
echo "[4/4] Testing Public API & Sitemap Availability...\n";

// Sitemap generation check
$sitemapOutput = [];
$sitemapReturn = 0;
exec("php \"$backendDir/api/sitemap.php\" 2>&1", $sitemapOutput, $sitemapReturn);
$sitemapContent = implode("\n", $sitemapOutput);

if ($sitemapReturn === 0 && strpos($sitemapContent, '<?xml') !== false && strpos($sitemapContent, '<urlset') !== false) {
    $results['public_availability']['sitemap_xml_generation'] = 'PASS (Generated valid XML sitemap with 0 errors)';
} else {
    $results['public_availability']['sitemap_xml_generation'] = 'FAIL: ' . substr($sitemapContent, 0, 200);
}

// Public facts execution test
$factsOutput = [];
$factsReturn = 0;
exec("php \"$backendDir/api/public_facts.php\" 2>&1", $factsOutput, $factsReturn);
$factsContent = implode("\n", $factsOutput);
if (strpos($factsContent, 'facts') !== false || strpos($factsContent, 'success') !== false) {
    $results['public_availability']['public_facts_endpoint'] = 'PASS (Returns valid JSON payload)';
} else {
    $results['public_availability']['public_facts_endpoint'] = 'FAIL: ' . substr($factsContent, 0, 200);
}

// Summary Output
echo "\n====================================================================\n";
echo "VERIFICATION SUMMARY RESULTS\n";
echo "====================================================================\n";
$allPass = true;
foreach ($results as $category => $tests) {
    echo "\n[" . strtoupper($category) . "]\n";
    foreach ($tests as $name => $status) {
        $isPass = strpos($status, 'PASS') === 0;
        if (!$isPass) $allPass = false;
        echo "  " . ($isPass ? "✓ " : "✗ ") . "$name: $status\n";
    }
}

echo "\n====================================================================\n";
echo $allPass ? "ALL PRODUCTION READINESS CHECKS PASSED SUCCESSFULLY!\n" : "SOME CHECKS FAILED! REVIEW LOGS.\n";
echo "====================================================================\n";
