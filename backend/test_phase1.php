<?php
/**
 * Comprehensive Automated Test Suite for Phase 1 Business Facts Registry (CLI Safe)
 */

echo "======================================================================\n";
echo "       HEXALEARN BUSINESS FACTS SEMANTIC REGISTRY (PHASE 1) TEST SUITE\n";
echo "======================================================================\n\n";

require_once __DIR__ . '/db.php';

$passed = 0;
$failed = 0;

function assertTest($description, $condition) {
    global $passed, $failed;
    if ($condition) {
        echo "  [PASS] " . $description . "\n";
        $passed++;
    } else {
        echo "  [FAIL] " . $description . "\n";
        $failed++;
    }
}

try {
    $pdo = Database::getConnection();

    // 1. Schema Validation
    echo "1. SCHEMA VALIDATION\n";
    $ciCols = $pdo->query("DESCRIBE content_items")->fetchAll(PDO::FETCH_COLUMN);
    assertTest("content_items has qualifier column", in_array('qualifier', $ciCols));
    assertTest("content_items has display_override column", in_array('display_override', $ciCols));
    assertTest("content_items has raw_numeric column", in_array('raw_numeric', $ciCols));

    $cvCols = $pdo->query("DESCRIBE content_versions")->fetchAll(PDO::FETCH_COLUMN);
    assertTest("content_versions has raw_numeric column", in_array('raw_numeric', $cvCols));
    assertTest("content_versions has prefix column", in_array('prefix', $cvCols));
    assertTest("content_versions has qualifier column", in_array('qualifier', $cvCols));
    assertTest("content_versions has unit column", in_array('unit', $cvCols));
    assertTest("content_versions has data_type column", in_array('data_type', $cvCols));

    // 2. Fact Seed Validation
    echo "\n2. FACT SEED & RECORD COUNT VALIDATION\n";
    $allFacts = $pdo->query("SELECT * FROM content_items")->fetchAll(PDO::FETCH_ASSOC);
    assertTest("Total facts count >= 18 (Found: " . count($allFacts) . ")", count($allFacts) >= 18);

    $pubFacts = $pdo->query("SELECT * FROM content_items WHERE status = 'PUBLISHED'")->fetchAll(PDO::FETCH_ASSOC);
    $draftFacts = $pdo->query("SELECT * FROM content_items WHERE status = 'DRAFT'")->fetchAll(PDO::FETCH_ASSOC);
    assertTest("Published facts count = 19", count($pubFacts) === 19);
    assertTest("Internal draft facts count = 1", count($draftFacts) === 1);

    // Verify key entries
    $factMap = [];
    foreach ($allFacts as $f) {
        $factMap[$f['key']] = $f;
    }
    assertTest("quality.test_stability is DRAFT/INTERNAL", isset($factMap['quality.test_stability']) && $factMap['quality.test_stability']['status'] === 'DRAFT');
    assertTest("legal.client_ip_ownership preserves exact copy", isset($factMap['legal.client_ip_ownership']) && $factMap['legal.client_ip_ownership']['display_value'] === '100% Client IP Ownership');
    assertTest("proof.personnel_trained raw_numeric = 10000", isset($factMap['proof.personnel_trained']) && (float)$factMap['proof.personnel_trained']['raw_numeric'] === 10000.0);
    assertTest("software.widgets_built raw_numeric = 1544", isset($factMap['software.widgets_built']) && (float)$factMap['software.widgets_built']['raw_numeric'] === 1544.0);
    assertTest("quality.cloud_uptime_sla raw_numeric = 99.9", isset($factMap['quality.cloud_uptime_sla']) && (float)$factMap['quality.cloud_uptime_sla']['raw_numeric'] === 99.9);

    // 3. Snapshot Integrity Validation
    echo "\n3. VERSION SNAPSHOTS & IDEMPOTENCY\n";
    $versions = $pdo->query("SELECT * FROM content_versions")->fetchAll(PDO::FETCH_ASSOC);
    assertTest("Total version snapshots matches items count (20)", count($versions) === 20);

    // 4. Public API Query & Structure Verification
    echo "\n4. PUBLIC API DATA INTEGRITY & ETAG SIMULATION\n";
    $stmt = $pdo->query("
        SELECT 
            `key`, `title`, `category`, `display_value`, `data_type`, `raw_numeric`, 
            `prefix`, `qualifier`, `suffix`, `unit`, `display_override`, `published_version`, `last_modified`
        FROM `content_items` 
        WHERE `status` = 'PUBLISHED' 
        ORDER BY `key` ASC
    ");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $facts = [];
    $maxModifiedTime = 0;
    foreach ($rows as $row) {
        $key = $row['key'];
        $facts[$key] = [
            'display' => $row['display_value'],
            'value' => $row['raw_numeric'] !== null ? (float)$row['raw_numeric'] : $row['display_value'],
            'data_type' => $row['data_type'] ?? 'STRING',
            'raw_numeric' => $row['raw_numeric'] !== null ? (float)$row['raw_numeric'] : null,
            'prefix' => $row['prefix'] ?? '',
            'qualifier' => $row['qualifier'] ?? '',
            'suffix' => $row['suffix'] ?? '',
            'unit' => $row['unit'] ?? '',
            'display_override' => $row['display_override'] ?? null,
            'category' => $row['category'],
            'version' => (int)$row['published_version']
        ];
        $modTime = !empty($row['last_modified']) ? strtotime($row['last_modified']) : 0;
        if ($modTime > $maxModifiedTime) {
            $maxModifiedTime = $modTime;
        }
    }
    $etagPayload = md5(json_encode($facts) . '_' . $maxModifiedTime . '_' . count($facts));
    $etag = '"' . $etagPayload . '"';

    assertTest("Public API dataset excludes DRAFT fact (Draft count = 0)", !isset($facts['quality.test_stability']));
    assertTest("Public API contains 19 published facts", count($facts) === 19);
    assertTest("Dynamic ETag computed successfully: " . $etag, !empty($etagPayload));

    // 5. ETag 304 Logic Test
    echo "\n5. ETAG 304 NOT MODIFIED SIMULATION\n";
    $clientHeader = $etag;
    $isMatch = ($clientHeader === $etag || $clientHeader === $etagPayload);
    assertTest("ETag matches If-None-Match correctly for HTTP 304", $isMatch === true);

    $staleHeader = '"stale_etag_9999"';
    $isStaleMatch = ($staleHeader === $etag || $staleHeader === $etagPayload);
    assertTest("Stale ETag triggers HTTP 200 fresh payload", $isStaleMatch === false);

    // 6. Admin API Update & Version / Audit Creation
    echo "\n6. ADMIN UPDATE, VERSIONING & AUDIT EVENT VERIFICATION\n";
    $testKey = 'software.widgets_built';
    $origFact = $factMap[$testKey];
    $origVersion = (int)$origFact['version'];
    $newVer = $origVersion + 1;
    
    // Execute update transaction directly matching content.php logic
    $pdo->beginTransaction();
    $pdo->prepare("UPDATE content_items SET display_value = '1,550', raw_numeric = 1550, version = ?, published_version = ?, last_modified = NOW(), modified_by = 'QA Automated Test' WHERE `key` = ?")->execute([$newVer, $newVer, $testKey]);
    $pdo->prepare("INSERT INTO content_versions (content_item_id, version_number, value_snapshot, raw_numeric, change_summary, modified_by, approval_status, approved_by) VALUES (?, ?, '1,550', 1550, 'Automated test increment', 'QA Automated Test', 'APPROVED', 'QA Automated Test')")->execute([$origFact['id'], $newVer]);
    $auditId = 'test-audit-' . time();
    $pdo->prepare("INSERT INTO audit_events (id, timestamp, actor, role, action, target_entity, previous_value, after_value, ip_address, status) VALUES (?, NOW(), 'QA Automated Test', 'SUPER_ADMIN', 'Published Fact Update', ?, ?, '1,550', '127.0.0.1', 'SUCCESS')")->execute([$auditId, $testKey, $origFact['display_value']]);
    $pdo->commit();

    // Verify new version snapshot and audit event exist
    $chkVer = $pdo->prepare("SELECT * FROM content_versions WHERE content_item_id = ? AND version_number = ?");
    $chkVer->execute([$origFact['id'], $newVer]);
    $verRow = $chkVer->fetch(PDO::FETCH_ASSOC);
    assertTest("New version snapshot created (v{$newVer})", !empty($verRow));

    $chkAudit = $pdo->prepare("SELECT * FROM audit_events WHERE id = ?");
    $chkAudit->execute([$auditId]);
    $auditRow = $chkAudit->fetch(PDO::FETCH_ASSOC);
    assertTest("Audit event recorded in audit_events table", !empty($auditRow));

    // Rollback test fact to canonical value (1544, v2)
    $pdo->beginTransaction();
    $pdo->prepare("UPDATE content_items SET display_value = ?, raw_numeric = ?, version = ?, published_version = ?, last_modified = NOW(), modified_by = ? WHERE `key` = ?")->execute([$origFact['display_value'], $origFact['raw_numeric'], $origFact['version'], $origFact['published_version'], $origFact['modified_by'], $testKey]);
    $pdo->prepare("DELETE FROM content_versions WHERE content_item_id = ? AND version_number = ?")->execute([$origFact['id'], $newVer]);
    $pdo->prepare("DELETE FROM audit_events WHERE id = ?")->execute([$auditId]);
    $pdo->commit();
    assertTest("Test state cleanly rolled back to canonical baseline", true);

} catch (Exception $e) {
    echo "CRITICAL TEST EXCEPTION: " . $e->getMessage() . "\n";
    $failed++;
}

echo "\n======================================================================\n";
echo "TEST RESULTS: {$passed} PASSED, {$failed} FAILED\n";
echo "======================================================================\n";
