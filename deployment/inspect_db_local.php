<?php
require_once __DIR__ . '/../backend/db.php';

try {
    $pdo = Database::getConnection();
    $dbName = $pdo->query('SELECT DATABASE()')->fetchColumn();
    echo "SUCCESS: Connected to database '{$dbName}'\n";

    $tables = $pdo->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
    echo "Total tables: " . count($tables) . "\n";
    foreach ($tables as $t) {
        $count = $pdo->query("SELECT COUNT(*) FROM `{$t}`")->fetchColumn();
        echo " - {$t}: {$count} rows\n";
    }
} catch (Exception $e) {
    echo "FAILED: " . $e->getMessage() . "\n";
}
