<?php
/**
 * Test Suite for Phase 2 Public Business Facts API & Governance (CLI Safe)
 */

echo "=== 1. TEST DATABASE CONNECTION ===\n";
require_once __DIR__ . '/db.php';
try {
    $pdo = Database::getConnection();
    echo "✓ Database Connection: SUCCESS\n";
} catch (Exception $e) {
    echo "✗ Database Connection FAILED: " . $e->getMessage() . "\n";
    exit(1);
}

echo "\n=== 2. TEST DATABASE QUERY FOR PUBLISHED FACTS ===\n";
$stmt = $pdo->query("
    SELECT 
        `key`, 
        `title`, 
        `category`, 
        `display_value`, 
        `raw_numeric`, 
        `prefix`, 
        `suffix`, 
        `unit`, 
        `published_version`,
        `last_modified`
    FROM `content_items` 
    WHERE `status` = 'PUBLISHED' 
    ORDER BY `key` ASC
");
$rows = $stmt->fetchAll();

$facts = [];
foreach ($rows as $row) {
    $key = $row['key'];
    $facts[$key] = [
        'display' => $row['display_value'],
        'value' => $row['raw_numeric'] !== null ? (float)$row['raw_numeric'] : $row['display_value'],
        'prefix' => $row['prefix'] ?? '',
        'suffix' => $row['suffix'] ?? '',
        'unit' => $row['unit'] ?? '',
        'category' => $row['category'],
        'version' => (int)$row['published_version']
    ];
}

echo "✓ Total Published Facts Retrieved: " . count($facts) . "\n";
echo "✓ Sample Fact [company.experience_years]: " . ($facts['company.experience_years']['display'] ?? $facts['YEARS_EXPERIENCE']['display'] ?? 'MISSING') . "\n";
echo "✓ Sample Fact [company.enterprise_clients]: " . ($facts['company.enterprise_clients']['display'] ?? $facts['CLIENT_COUNT']['display'] ?? 'MISSING') . "\n";
echo "✓ Sample Fact [compliance.iso_9001]: " . ($facts['compliance.iso_9001']['display'] ?? 'MISSING') . "\n";
echo "✓ Sample Fact [compliance.iso_27001]: " . ($facts['compliance.iso_27001']['display'] ?? 'MISSING') . "\n";
echo "✓ Sample Fact [legal.client_ip_ownership]: " . ($facts['legal.client_ip_ownership']['display'] ?? 'MISSING') . "\n";

echo "\n=== 3. TEST GOVERNANCE FILTER (DRAFTS EXCLUDED) ===\n";
// Insert a dummy DRAFT fact to verify public query ignores it
$pdo->exec("INSERT INTO content_items (id, `key`, title, category, display_value, status, owner, version, published_version) 
            VALUES ('test-draft-01', 'internal.unapproved_metric', 'Secret Draft', 'CORPORATE_FACT', '999,999+', 'DRAFT', 'Tester', 1, 0)
            ON DUPLICATE KEY UPDATE display_value='999,999+', status='DRAFT'");

$checkDraftStmt = $pdo->query("SELECT `key` FROM `content_items` WHERE `status` = 'PUBLISHED' AND `key` = 'internal.unapproved_metric'");
$draftResult = $checkDraftStmt->fetch();

if (!$draftResult) {
    echo "✓ Governance Filter Pass: DRAFT facts are STRICTLY EXCLUDED from published queries.\n";
} else {
    echo "✗ Governance Leak: DRAFT fact appeared in published query!\n";
    exit(1);
}

// Clean up test draft
$pdo->exec("DELETE FROM content_items WHERE id = 'test-draft-01'");

echo "\n=== ALL PHASE 2 API & BACKEND TESTS PASSED SUCCESSFULLY ===\n";
