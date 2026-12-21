<?php
/**
 * Idempotent Migration for SEO Management Studio & SEO_TEAM RBAC
 * Preserves all existing seo_metadata rows and adds versioning, soft-delete,
 * editable dev/prod canonicals, structured data columns, and SEO_TEAM role.
 */

require_once __DIR__ . '/db.php';

$pdo = Database::getConnection();

// 1. Add missing columns to seo_metadata safely
$existingCols = [];
foreach ($pdo->query("SHOW COLUMNS FROM seo_metadata") as $col) {
    $existingCols[$col['Field']] = true;
}

$alterClauses = [];
$newCols = [
    'logical_canonical_route' => "ADD COLUMN logical_canonical_route VARCHAR(255) NULL AFTER canonical_url",
    'dev_canonical_url' => "ADD COLUMN dev_canonical_url VARCHAR(255) NULL AFTER logical_canonical_route",
    'prod_canonical_url' => "ADD COLUMN prod_canonical_url VARCHAR(255) NULL AFTER dev_canonical_url",
    'breadcrumb_json' => "ADD COLUMN breadcrumb_json LONGTEXT NULL AFTER schema_json",
    'local_business_json' => "ADD COLUMN local_business_json LONGTEXT NULL AFTER breadcrumb_json",
    'is_deleted' => "ADD COLUMN is_deleted TINYINT(1) NOT NULL DEFAULT 0 AFTER status",
    'deleted_at' => "ADD COLUMN deleted_at DATETIME NULL AFTER is_deleted",
    'deleted_by' => "ADD COLUMN deleted_by VARCHAR(128) NULL AFTER deleted_at",
];

foreach ($newCols as $colName => $clause) {
    if (!isset($existingCols[$colName])) {
        $alterClauses[] = $clause;
    }
}

if (!empty($alterClauses)) {
    $pdo->exec("ALTER TABLE seo_metadata " . implode(', ', $alterClauses));
    echo "Updated seo_metadata columns.\n";
} else {
    echo "seo_metadata columns already up to date.\n";
}

// 2. Create seo_metadata_versions table
$pdo->exec("CREATE TABLE IF NOT EXISTS seo_metadata_versions (
    id VARCHAR(64) PRIMARY KEY,
    seo_id VARCHAR(64) NOT NULL,
    page_route VARCHAR(255) NOT NULL,
    version INT UNSIGNED NOT NULL,
    action_type ENUM('CREATE','UPDATE','SOFT_DELETE','RESTORE') NOT NULL DEFAULT 'UPDATE',
    snapshot_json LONGTEXT NOT NULL,
    change_note VARCHAR(255) NULL,
    changed_by VARCHAR(128) NOT NULL,
    changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_seo_route (page_route, version),
    INDEX idx_seo_id (seo_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
echo "Ensured seo_metadata_versions table.\n";

// 3. Backfill canonicals & initial version snapshots for existing rows (preserving all existing values)
$rows = $pdo->query("SELECT * FROM seo_metadata")->fetchAll(PDO::FETCH_ASSOC);
$updateCanonStmt = $pdo->prepare("
    UPDATE seo_metadata
    SET logical_canonical_route = COALESCE(NULLIF(logical_canonical_route, ''), ?),
        dev_canonical_url = COALESCE(NULLIF(dev_canonical_url, ''), ?),
        prod_canonical_url = COALESCE(NULLIF(prod_canonical_url, ''), ?)
    WHERE id = ?
");
$checkVerStmt = $pdo->prepare("SELECT COUNT(*) FROM seo_metadata_versions WHERE page_route = ?");
$insVerStmt = $pdo->prepare("
    INSERT INTO seo_metadata_versions (id, seo_id, page_route, version, action_type, snapshot_json, change_note, changed_by, changed_at)
    VALUES (?, ?, ?, ?, 'CREATE', ?, 'Initial baseline preserved during migration', ?, COALESCE(?, NOW()))
");

foreach ($rows as $row) {
    $route = $row['page_route'];
    $logical = $route;
    $devUrl = 'http://localhost:3000' . ($route === '/' ? '/' : $route);
    $prodUrl = !empty($row['canonical_url']) ? $row['canonical_url'] : ('https://hexalearn.com' . ($route === '/' ? '/' : $route));

    $updateCanonStmt->execute([$logical, $devUrl, $prodUrl, $row['id']]);

    $checkVerStmt->execute([$route]);
    if ((int)$checkVerStmt->fetchColumn() === 0) {
        $row['logical_canonical_route'] = $row['logical_canonical_route'] ?: $logical;
        $row['dev_canonical_url'] = $row['dev_canonical_url'] ?: $devUrl;
        $row['prod_canonical_url'] = $row['prod_canonical_url'] ?: $prodUrl;
        $verId = 'ver-' . substr(md5($row['id'] . '-v' . $row['version']), 0, 14);
        $insVerStmt->execute([
            $verId,
            $row['id'],
            $route,
            (int)($row['version'] ?: 1),
            json_encode($row, JSON_UNESCAPED_SLASHES),
            $row['modified_by'] ?: 'System Migration',
            $row['last_modified'] ?: null,
        ]);
    }
}
echo "Backfilled " . count($rows) . " existing seo_metadata rows.\n";

// 4. Add SEO_TEAM role & default SEO_TEAM user (idempotent)
$pdo->prepare("INSERT IGNORE INTO admin_roles (id, name, description) VALUES ('SEO_TEAM', 'SEO Team', 'Exclusive access to SEO Management Studio')")
    ->execute();

$seoPassHash = password_hash('HexaSEO@2026', PASSWORD_DEFAULT);
$pdo->prepare("INSERT IGNORE INTO admin_users (id, name, email, password_hash, role_id, mfa_status, status) VALUES ('usr_seo_001', 'seo_team', 'seo.team@hexalearn.com', ?, 'SEO_TEAM', 'OPTIONAL', 'ACTIVE')")
    ->execute([$seoPassHash]);
echo "Ensured SEO_TEAM role and usr_seo_001 account.\n";
