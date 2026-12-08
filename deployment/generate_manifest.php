<?php
/**
 * HexaLearn Production Deployment SHA-256 Manifest Generator
 */

$distDir = realpath(__DIR__ . '/../dist');
$backendDir = realpath(__DIR__ . '/../backend');
$rootDir = realpath(__DIR__ . '/..');

function scanDirRecursive($dir, &$results, $baseDir) {
    if (!is_dir($dir)) return;
    $items = scandir($dir);
    foreach ($items as $item) {
        if ($item === '.' || $item === '..') continue;
        $path = $dir . '/' . $item;
        if (is_dir($path)) {
            scanDirRecursive($path, $results, $baseDir);
        } else {
            $rel = str_replace('\\', '/', substr($path, strlen($baseDir) + 1));
            $results[] = [
                'full' => $path,
                'relative' => $rel
            ];
        }
    }
}

$filesToHash = [];

// 1. All dist/ files (destination: public_html/live/)
scanDirRecursive($distDir, $filesToHash, $rootDir);

// 2. Authoritative backend/ files (destination: public_html/backend/)
// Exclude development env files and local temporary files
$excludedBackend = ['.env.dev', '.env.local', 'uploads', 'vendor'];
$backendItems = scandir($backendDir);
foreach ($backendItems as $item) {
    if ($item === '.' || $item === '..' || in_array($item, $excludedBackend)) continue;
    $p = $backendDir . '/' . $item;
    if (is_dir($p)) {
        scanDirRecursive($p, $filesToHash, $rootDir);
    } else {
        $rel = str_replace('\\', '/', substr($p, strlen($rootDir) + 1));
        $filesToHash[] = [
            'full' => $p,
            'relative' => $rel
        ];
    }
}

// 3. Deployment root .htaccess (destination: public_html/.htaccess)
$prodHtaccess = __DIR__ . '/production.htaccess';
if (file_exists($prodHtaccess)) {
    $filesToHash[] = [
        'full' => $prodHtaccess,
        'relative' => 'deployment/production.htaccess'
    ];
}

$manifestLines = [];
$manifestLines[] = "# ==============================================================================";
$manifestLines[] = "# HexaLearn Production Release SHA-256 Integrity Manifest";
$manifestLines[] = "# Target: https://hexalearn.com/ | Generated: " . gmdate('Y-m-d H:i:s') . " UTC";
$manifestLines[] = "# ==============================================================================";
$manifestLines[] = "";

$totalCount = 0;
foreach ($filesToHash as $item) {
    if (file_exists($item['full']) && !is_dir($item['full'])) {
        $hash = hash_file('sha256', $item['full']);
        $manifestLines[] = "{$hash}  {$item['relative']}";
        $totalCount++;
    }
}

$outputFile = __DIR__ . '/DEPLOYMENT_MANIFEST.sha256';
file_put_contents($outputFile, implode("\n", $manifestLines) . "\n");

echo "Deployment manifest generated successfully!\n";
echo "Total files indexed: {$totalCount}\n";
echo "Manifest path: {$outputFile}\n";
