<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

if (php_sapi_name() !== 'cli' && !AuthHelper::checkAdminAuth()) {
    http_response_code(403);
    die("Access Denied: Administrative execution only.\n");
}
$pdo = Database::getConnection();

$stmt = $pdo->query("SELECT `key`, status, display_value, raw_numeric, prefix, qualifier, suffix, unit FROM content_items ORDER BY `key` ASC");
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "DATABASE CONTENT_ITEMS (" . count($rows) . " rows):\n";
foreach ($rows as $r) {
    echo sprintf(" - %-32s [%-9s] => %-25s (raw: %-6s, pfx:'%s', qual:'%s', sfx:'%s', unit:'%s')\n",
        $r['key'], $r['status'], $r['display_value'], $r['raw_numeric'] ?? 'null', $r['prefix'] ?? '', $r['qualifier'] ?? '', $r['suffix'] ?? '', $r['unit'] ?? ''
    );
}
