<?php
/**
 * HexaLearn Enterprise Content Registry API Handler
 * Extended for Full Semantic Business Facts Management & Version History
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../auth_helper.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $pdo = Database::getConnection();

    // 1. GET: Fetch all content items OR single item version history
    if ($method === 'GET') {
        $action = $_GET['action'] ?? 'list';
        $key = $_GET['key'] ?? null;

        if ($action === 'history' && $key) {
            // Fetch version history for specific fact key
            $stmt = $pdo->prepare("
                SELECT 
                    cv.id,
                    cv.content_item_id,
                    cv.version_number,
                    cv.value_snapshot,
                    cv.raw_numeric,
                    cv.prefix,
                    cv.qualifier,
                    cv.suffix,
                    cv.unit,
                    cv.display_override,
                    cv.data_type,
                    cv.change_summary,
                    cv.modified_by,
                    cv.approval_status,
                    cv.approved_by,
                    cv.created_at
                FROM content_versions cv
                JOIN content_items ci ON cv.content_item_id = ci.id
                WHERE ci.key = ?
                ORDER BY cv.version_number DESC
            ");
            $stmt->execute([$key]);
            $history = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                'success' => true,
                'source' => 'DATABASE_LIVE',
                'key' => $key,
                'history' => $history,
                'count' => count($history)
            ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            exit;
        }

        // Default: List all content items
        $stmt = $pdo->query("SELECT * FROM content_items ORDER BY category, title ASC");
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true,
            'source' => 'DATABASE_LIVE',
            'data' => $items,
            'count' => count($items)
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    }

    // 2. POST: Update/Publish Semantic Fact
    if ($method === 'POST') {
        AuthHelper::requireAdminAuth('content publication');
        $rawInput = file_get_contents('php://input');
        if (empty($rawInput) && php_sapi_name() === 'cli') {
            $rawInput = file_get_contents('php://stdin');
        }
        $input = json_decode($rawInput, true);
        if (!$input || empty($input['key'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Missing required fact key']);
            exit;
        }

        $key = $input['key'];
        $title = $input['title'] ?? null;
        $description = $input['description'] ?? null;
        $category = $input['category'] ?? null;
        $val = $input['display_value'] ?? null;
        $rawNumeric = isset($input['raw_numeric']) && is_numeric($input['raw_numeric']) ? (float)$input['raw_numeric'] : null;
        $prefix = $input['prefix'] ?? null;
        $qualifier = $input['qualifier'] ?? null;
        $suffix = $input['suffix'] ?? null;
        $unit = $input['unit'] ?? null;
        $displayOverride = $input['display_override'] ?? null;
        $dataType = $input['data_type'] ?? null;
        $status = $input['status'] ?? null;
        $riskLevel = $input['risk_level'] ?? null;
        $owner = $input['owner'] ?? null;
        $verificationSource = $input['verification_source'] ?? null;
        $lastVerified = $input['last_verified'] ?? null;
        $actor = $input['actor'] ?? 'Admin Lead';
        $reason = $input['change_summary'] ?? 'Updated governed business fact';

        $pdo->beginTransaction();

        // 1. Get current fact state with row lock
        $stmt = $pdo->prepare("SELECT * FROM content_items WHERE `key` = ? FOR UPDATE");
        $stmt->execute([$key]);
        $curr = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$curr) {
            $pdo->rollBack();
            http_response_code(404);
            echo json_encode(['success' => false, 'error' => 'Fact key not found']);
            exit;
        }

        $newVersion = ((int)$curr['version']) + 1;
        
        // Merge provided fields with existing fields if not supplied
        $finalTitle = $title !== null ? $title : $curr['title'];
        $finalDescription = $description !== null ? $description : $curr['description'];
        $finalCategory = $category !== null ? $category : $curr['category'];
        $finalRawNumeric = $rawNumeric !== null ? $rawNumeric : $curr['raw_numeric'];
        $finalPrefix = $prefix !== null ? $prefix : $curr['prefix'];
        $finalQualifier = $qualifier !== null ? $qualifier : $curr['qualifier'];
        $finalSuffix = $suffix !== null ? $suffix : $curr['suffix'];
        $finalUnit = $unit !== null ? $unit : $curr['unit'];
        $finalDisplayOverride = $displayOverride !== null ? $displayOverride : $curr['display_override'];
        $finalDataType = $dataType !== null ? $dataType : $curr['data_type'];
        $finalStatus = $status !== null ? $status : $curr['status'];
        $finalRiskLevel = $riskLevel !== null ? $riskLevel : $curr['risk_level'];
        $finalOwner = $owner !== null ? $owner : $curr['owner'];
        $finalVerificationSource = $verificationSource !== null ? $verificationSource : $curr['verification_source'];
        $finalLastVerified = $lastVerified !== null ? $lastVerified : $curr['last_verified'];

        // Automatically format display_value from semantic parts if not explicitly provided
        if ($val !== null && !empty($val)) {
            $finalDisplayValue = $val;
        } elseif (!empty($finalDisplayOverride)) {
            $finalDisplayValue = $finalDisplayOverride;
        } elseif ($finalRawNumeric !== null) {
            $formattedNum = number_format($finalRawNumeric);
            $finalDisplayValue = trim("{$finalPrefix}{$finalQualifier}{$formattedNum}{$finalSuffix}");
        } else {
            $finalDisplayValue = $curr['display_value'];
        }

        // 2. Update content_items
        $upd = $pdo->prepare("
            UPDATE content_items 
            SET 
                title = ?,
                description = ?,
                category = ?,
                display_value = ?,
                raw_numeric = ?,
                prefix = ?,
                qualifier = ?,
                suffix = ?,
                unit = ?,
                display_override = ?,
                data_type = ?,
                status = ?,
                risk_level = ?,
                owner = ?,
                verification_source = ?,
                last_verified = ?,
                version = ?, 
                published_version = ?, 
                last_modified = NOW(), 
                modified_by = ? 
            WHERE `key` = ?
        ");
        $upd->execute([
            $finalTitle,
            $finalDescription,
            $finalCategory,
            $finalDisplayValue,
            $finalRawNumeric,
            $finalPrefix,
            $finalQualifier,
            $finalSuffix,
            $finalUnit,
            $finalDisplayOverride,
            $finalDataType,
            $finalStatus,
            $finalRiskLevel,
            $finalOwner,
            $finalVerificationSource,
            $finalLastVerified,
            $newVersion,
            $newVersion,
            $actor,
            $key
        ]);

        // 3. Record snapshot in content_versions with full semantic state
        $verStmt = $pdo->prepare("
            INSERT INTO content_versions (
                content_item_id, 
                version_number, 
                value_snapshot, 
                raw_numeric,
                prefix,
                qualifier,
                suffix,
                unit,
                display_override,
                data_type,
                change_summary, 
                modified_by, 
                approval_status, 
                approved_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'APPROVED', ?)
        ");
        $verStmt->execute([
            $curr['id'],
            $newVersion,
            $finalDisplayValue,
            $finalRawNumeric,
            $finalPrefix,
            $finalQualifier,
            $finalSuffix,
            $finalUnit,
            $finalDisplayOverride,
            $finalDataType,
            $reason,
            $actor,
            $actor
        ]);

        // 4. Record audit event
        $auditStmt = $pdo->prepare("
            INSERT INTO audit_events (
                id, timestamp, actor, role, action, target_entity, previous_value, after_value, ip_address, status
            ) VALUES (?, NOW(), ?, 'SUPER_ADMIN', ?, ?, ?, ?, ?, 'SUCCESS')
        ");
        $auditId = 'log-' . time() . '-' . mt_rand(1000, 9999);
        $actionDesc = "Published Fact Update ({$key} -> v{$newVersion})";
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        $auditStmt->execute([
            $auditId,
            $actor,
            $actionDesc,
            $key,
            $curr['display_value'],
            $finalDisplayValue,
            $ip
        ]);

        $pdo->commit();

        echo json_encode([
            'success' => true,
            'source' => 'DATABASE_TRANSACTION_COMMITTED',
            'version' => $newVersion,
            'key' => $key,
            'new_value' => $finalDisplayValue,
            'raw_numeric' => $finalRawNumeric,
            'audit_id' => $auditId
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    }

} catch (Exception $e) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'source' => 'ERROR_STATE',
        'error' => 'Database operation failed: ' . $e->getMessage()
    ]);
    exit;
}
