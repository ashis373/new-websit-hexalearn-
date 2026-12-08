<?php
require_once __DIR__ . '/../backend/db.php';
$pdo = Database::getConnection();
$facts = $pdo->query("SELECT id, `key`, title, display_value FROM content_items ORDER BY id ASC")->fetchAll();
echo "Total content items: " . count($facts) . "\n";
foreach ($facts as $f) {
    echo "{$f['id']}: {$f['key']} => {$f['display_value']}\n";
}
