<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

if (php_sapi_name() !== 'cli' && !AuthHelper::checkAdminAuth()) {
    http_response_code(403);
    die("Access Denied: Administrative execution only.\n");
}

try {
    $pdo = Database::getConnection();
    echo "Connected successfully to MySQL.\n";

    echo "=== DESCRIBE content_items ===\n";
    $stmt = $pdo->query("DESCRIBE content_items");
    $cols = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($cols as $c) {
        echo sprintf(" - %-20s %-20s Null:%-5s Key:%-5s Default:%s\n", $c['Field'], $c['Type'], $c['Null'], $c['Key'], $c['Default']);
    }

    echo "\n=== DESCRIBE content_versions ===\n";
    $stmt2 = $pdo->query("DESCRIBE content_versions");
    $vcols = $stmt2->fetchAll(PDO::FETCH_ASSOC);
    foreach ($vcols as $c) {
        echo sprintf(" - %-20s %-20s Null:%-5s Key:%-5s Default:%s\n", $c['Field'], $c['Type'], $c['Null'], $c['Key'], $c['Default']);
    }

    echo "\n=== CURRENT ROWS IN content_items ===\n";
    $stmt3 = $pdo->query("SELECT id, `key`, title, display_value, category, status, version, published_version FROM content_items");
    $rows = $stmt3->fetchAll(PDO::FETCH_ASSOC);
    echo "Total content_items: " . count($rows) . "\n";
    foreach ($rows as $r) {
        echo sprintf(" - [%s] %-30s => %-25s (v%s, pub_v%s, status: %s)\n", $r['id'], $r['key'], $r['display_value'], $r['version'], $r['published_version'], $r['status']);
    }

} catch (Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
