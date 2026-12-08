<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

if (php_sapi_name() !== 'cli' && !AuthHelper::checkAdminAuth()) {
    http_response_code(403);
    die("Access Denied: Administrative execution only.\n");
}

try {
    $pdo = Database::getConnection();
    echo "=== CURRENT ROWS IN content_versions ===\n";
    $stmt = $pdo->query("SELECT id, content_item_id, version_number, value_snapshot, change_summary, modified_by, approval_status, approved_by, created_at FROM content_versions ORDER BY content_item_id, version_number");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo "Total content_versions: " . count($rows) . "\n";
    foreach ($rows as $r) {
        echo sprintf(" - [id:%s] item:%-10s v%-2s => %-30s (%s, by %s)\n", $r['id'], $r['content_item_id'], $r['version_number'], substr($r['value_snapshot'], 0, 30), $r['approval_status'], $r['modified_by']);
    }
} catch (Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
