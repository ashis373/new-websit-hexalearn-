<?php
require_once __DIR__ . '/db.php';
$pdo = Database::getConnection();

echo "=== 1. Checking Database Testimonials Count ===\n";
$stmt = $pdo->query("SELECT id, client_name, role_title, display_order, status FROM testimonials ORDER BY display_order ASC");
$rows = $stmt->fetchAll();
echo "Total Rows in DB: " . count($rows) . "\n";
foreach ($rows as $r) {
    echo " - [{$r['status']}] #{$r['display_order']} {$r['id']} ({$r['client_name']})\n";
}

echo "\n=== 2. Testing Non-Published Filtering ===\n";
$pdo->exec("INSERT INTO testimonials (id, client_name, company_industry, quote_text, status, results_json, modified_by) 
            VALUES ('test-temp-draft', 'Draft Client', 'Technology', 'Draft quote', 'DRAFT', '[]', 'Test Runner')
            ON DUPLICATE KEY UPDATE status='DRAFT'");

$pdo->exec("INSERT INTO testimonials (id, client_name, company_industry, quote_text, status, results_json, modified_by) 
            VALUES ('test-temp-archived', 'Archived Client', 'Technology', 'Archived quote', 'ARCHIVED', '[]', 'Test Runner')
            ON DUPLICATE KEY UPDATE status='ARCHIVED'");

// Fetch via public API URL
$publicJson = file_get_contents('http://localhost/internal/website-transformation/backend/api/public_testimonials.php');
$publicData = json_decode($publicJson, true);

echo "Public API returned item count: " . $publicData['count'] . "\n";
$foundDraft = false;
$foundArchived = false;
foreach ($publicData['testimonials'] as $t) {
    if ($t['id'] === 'test-temp-draft') $foundDraft = true;
    if ($t['id'] === 'test-temp-archived') $foundArchived = true;
}

echo "Draft included in public feed: " . ($foundDraft ? "FAIL (Draft visible)" : "PASS (Draft excluded)") . "\n";
echo "Archived included in public feed: " . ($foundArchived ? "FAIL (Archived visible)" : "PASS (Archived excluded)") . "\n";

// Clean up temporary test records
$pdo->exec("DELETE FROM testimonials WHERE id IN ('test-temp-draft', 'test-temp-archived')");
echo "Temporary test records purged successfully.\n";

echo "\n=== 3. Testing Service and Industry Filtering ===\n";
$elearningJson = file_get_contents('http://localhost/internal/website-transformation/backend/api/public_testimonials.php?service=elearning');
$elearningData = json_decode($elearningJson, true);
echo "eLearning Filtered count: " . $elearningData['count'] . "\n";

$softwareJson = file_get_contents('http://localhost/internal/website-transformation/backend/api/public_testimonials.php?service=software');
$softwareData = json_decode($softwareJson, true);
echo "Software Filtered count: " . $softwareData['count'] . "\n";

echo "\nAll tests completed.\n";
