<?php
/**
 * HexaLearn Database Migration Runner
 * Safe, idempotent execution of schema migrations with dynamic ALTER checks
 */

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

// Only allow execution from CLI or authenticated admin
if (php_sapi_name() !== 'cli' && !AuthHelper::checkAdminAuth()) {
    http_response_code(403);
    die("Access Denied: Migration runner restricted to CLI or authorized administrative execution.\n");
}

try {
    $pdo = Database::getConnection();
    echo "Connected to MySQL successfully.\n";

    // 1. Run schema baseline if needed
    $schemaFile = dirname(__DIR__) . '/database/schema.sql';
    if (file_exists($schemaFile)) {
        echo "Applying database/schema.sql...\n";
        $sql = file_get_contents($schemaFile);
        $pdo->exec($sql);
        echo "schema.sql applied successfully.\n";
    }

    // 2. Pre-Migration Check: Non-destructively ensure semantic columns exist on content_items & content_versions
    echo "Checking schema columns on content_items...\n";
    $ciCols = $pdo->query("DESCRIBE content_items")->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('qualifier', $ciCols)) {
        echo "Adding 'qualifier' column to content_items...\n";
        $pdo->exec("ALTER TABLE `content_items` ADD COLUMN `qualifier` VARCHAR(16) NULL DEFAULT '' AFTER `prefix`");
    }
    if (!in_array('display_override', $ciCols)) {
        echo "Adding 'display_override' column to content_items...\n";
        $pdo->exec("ALTER TABLE `content_items` ADD COLUMN `display_override` TEXT NULL AFTER `unit`");
    }

    echo "Checking schema columns on content_versions...\n";
    $cvCols = $pdo->query("DESCRIBE content_versions")->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('raw_numeric', $cvCols)) {
        echo "Adding semantic snapshot columns to content_versions...\n";
        $pdo->exec("
            ALTER TABLE `content_versions` 
                ADD COLUMN `raw_numeric` DECIMAL(12,2) NULL AFTER `value_snapshot`,
                ADD COLUMN `prefix` VARCHAR(32) NULL DEFAULT '' AFTER `raw_numeric`,
                ADD COLUMN `qualifier` VARCHAR(16) NULL DEFAULT '' AFTER `prefix`,
                ADD COLUMN `suffix` VARCHAR(32) NULL DEFAULT '' AFTER `qualifier`,
                ADD COLUMN `unit` VARCHAR(64) NULL DEFAULT '' AFTER `suffix`,
                ADD COLUMN `display_override` TEXT NULL AFTER `unit`,
                ADD COLUMN `data_type` ENUM('STRING', 'NUMBER', 'BOOLEAN', 'JSON') DEFAULT 'STRING' AFTER `display_override`
        ");
    }

    // 3. Run migrations in order
    $migrationsDir = dirname(__DIR__) . '/database/migrations';
    if (is_dir($migrationsDir)) {
        $files = glob($migrationsDir . '/*.sql');
        sort($files);
        foreach ($files as $file) {
            $baseName = basename($file);
            echo "Applying migration: {$baseName}...\n";
            $sql = file_get_contents($file);
            $pdo->exec($sql);
            echo "Migration {$baseName} applied successfully.\n";
        }
    }

    echo "\n=== VERIFICATION ===\n";
    $stmt = $pdo->query("SELECT id, `key`, display_value, category, status, version, published_version FROM content_items ORDER BY id ASC");
    $rows = $stmt->fetchAll();
    echo "Seeded Business Facts (" . count($rows) . " items):\n";
    foreach ($rows as $r) {
        echo sprintf(" - [%s] %-32s => %-30s (%s, v%s)\n", $r['status'], $r['key'], $r['display_value'], $r['category'], $r['published_version']);
    }

} catch (Exception $e) {
    echo "MIGRATION_FAILED: " . $e->getMessage() . "\n";
    exit(1);
}
