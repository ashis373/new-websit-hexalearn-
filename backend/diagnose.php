<?php
/**
 * HexaLearn Server Environment Diagnostic Tool
 */
header('Content-Type: text/plain; charset=utf-8');

require_once __DIR__ . '/auth_helper.php';

if (php_sapi_name() !== 'cli' && !AuthHelper::checkAdminAuth()) {
    http_response_code(403);
    die("Access Denied: Server diagnostics restricted to CLI or authorized administrative execution.\n");
}

echo "=== SERVER DIAGNOSTIC ===\n";
echo "PHP Version: " . phpversion() . "\n";
echo "Current Directory: " . __DIR__ . "\n";
echo "Parent Directory: " . dirname(__DIR__) . "\n";

echo "\n=== CHECKING CONFIGURATION FILES ===\n";
$files = [
    __DIR__ . '/.env.dev',
    __DIR__ . '/.env.local',
    __DIR__ . '/.env',
    dirname(__DIR__) . '/.env.dev',
    dirname(__DIR__) . '/.env.local',
    dirname(__DIR__) . '/.env'
];

foreach ($files as $f) {
    if (file_exists($f)) {
        echo "[FOUND] {$f} (Size: " . filesize($f) . " bytes)\n";
        $lines = file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            $line = trim($line);
            if ($line === '' || $line[0] === '#') continue;
            if (strpos($line, '=') !== false) {
                list($key, $val) = explode('=', $line, 2);
                $key = trim($key);
                if ($key === 'DB_PASSWORD') {
                    echo "  - {$key} = [HIDDEN (" . strlen(trim($val)) . " chars)]\n";
                } else {
                    echo "  - {$key} = {$val}\n";
                }
            }
        }
    } else {
        echo "[NOT FOUND] {$f}\n";
    }
}

echo "\n=== DIRECTORY LISTING OF BACKEND ===\n";
$dirFiles = scandir(__DIR__);
foreach ($dirFiles as $df) {
    if ($df === '.' || $df === '..') continue;
    echo " - {$df}\n";
}
