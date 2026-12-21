<?php
/**
 * HexaLearn Enterprise Governed SEO API Handler
 * Phase 3AY+: Centralized MySQL SEO Management Studio, Versioning, Soft-Delete & RBAC
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Admin-Token');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../auth_helper.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if (php_sapi_name() === 'cli') {
    $qs = $_SERVER['QUERY_STRING'] ?? getenv('QUERY_STRING') ?: '';
    if ($qs !== '' && empty($_GET)) {
        parse_str($qs, $_GET);
    }
}

function normalizeSeoRoute(string $route): string {
    $clean = '/' . ltrim(trim($route), '/');
    if ($clean !== '/' && substr($clean, -1) === '/') {
        $clean = rtrim($clean, '/');
    }
    return $clean;
}

function getSeoActorRole(): string {
    return $_SESSION['hl_admin_role'] ?? 'SUPER_ADMIN';
}

function recordSeoVersion(PDO $pdo, array $row, string $actionType, string $actor, string $note = ''): void {
    $verId = 'ver-' . substr(md5($row['page_route'] . '-' . $actionType . '-' . microtime(true) . '-' . mt_rand()), 0, 16);
    $stmt = $pdo->prepare("
        INSERT INTO seo_metadata_versions
            (id, seo_id, page_route, version, action_type, snapshot_json, change_note, changed_by, changed_at)
        VALUES
            (?, ?, ?, ?, ?, ?, ?, ?, NOW())
    ");
    $stmt->execute([
        $verId,
        $row['id'],
        $row['page_route'],
        (int)($row['version'] ?? 1),
        $actionType,
        json_encode($row, JSON_UNESCAPED_SLASHES),
        $note ?: null,
        $actor
    ]);
}

function logSeoAudit(PDO $pdo, string $actor, string $role, string $actionDesc, string $targetEntity, string $afterVal): void {
    $auditStmt = $pdo->prepare("
        INSERT INTO audit_events (id, timestamp, actor, role, action, target_entity, after_value, ip_address, status)
        VALUES (?, NOW(), ?, ?, ?, ?, ?, ?, 'SUCCESS')
    ");
    $auditId = 'log-seo-' . time() . '-' . mt_rand(100, 999);
    $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
    $auditStmt->execute([$auditId, $actor, $role, $actionDesc, $targetEntity, mb_substr($afterVal, 0, 250), $ip]);
}

function getSeoSnapshotPath(): string {
    return __DIR__ . '/../data/seo_published_snapshot.json';
}

function getGlobalBotsFromDb(PDO $pdo): array {
    $stmt = $pdo->prepare("SELECT schema_json FROM seo_metadata WHERE page_route = '__global_seo_settings__' LIMIT 1");
    $stmt->execute();
    $raw = $stmt->fetchColumn();
    if ($raw) {
        $decoded = json_decode($raw, true);
        if (is_array($decoded) && isset($decoded['bot_directives']) && is_array($decoded['bot_directives'])) {
            return $decoded['bot_directives'];
        }
    }
    return [];
}

function fetchPublishedSeoMap(PDO $pdo): array {
    $stmt = $pdo->query("
        SELECT page_route, page_name, category, meta_title, meta_description,
               canonical_url, logical_canonical_route, dev_canonical_url, prod_canonical_url,
               robots_directive, googlebot_directive,
               og_title, og_description, og_url, og_image_url, og_image_alt,
               twitter_card, twitter_title, twitter_description, twitter_image_url, twitter_image_alt,
               schema_type, schema_json, breadcrumb_json, local_business_json,
               is_indexable, status, version, last_modified
        FROM seo_metadata
        WHERE status = 'PUBLISHED' AND (is_deleted = 0 OR is_deleted IS NULL) AND page_route != '__global_seo_settings__'
        ORDER BY page_route ASC
    ");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $map = [];
    foreach ($rows as $r) {
        if (!empty($r['page_route'])) {
            $map[$r['page_route']] = $r;
        }
    }
    return $map;
}

function writeSeoSnapshotAtomic(PDO $pdo): bool {
    $map = fetchPublishedSeoMap($pdo);
    // Safeguard 2: Never overwrite a valid snapshot with empty/incomplete data
    if (!is_array($map) || count($map) === 0) {
        return false;
    }

    $payload = [
        'generated_at' => gmdate('Y-m-d\TH:i:s\Z'),
        'count' => count($map),
        'global_bots' => getGlobalBotsFromDb($pdo),
        'data' => $map
    ];
    $json = json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    if ($json === false || json_last_error() !== JSON_ERROR_NONE) {
        return false;
    }

    $targetPath = getSeoSnapshotPath();
    $dir = dirname($targetPath);
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }

    // Safeguard 3: Atomic write (write temp file + rename)
    $tmpPath = $targetPath . '.tmp.' . getmypid() . '.' . mt_rand(1000, 9999);
    if (@file_put_contents($tmpPath, $json, LOCK_EX) === false) {
        @unlink($tmpPath);
        return false;
    }

    if (!@rename($tmpPath, $targetPath)) {
        // Windows fallback if target exists
        @copy($tmpPath, $targetPath);
        @unlink($tmpPath);
    }
    return true;
}

function readSeoSnapshotDecoded(): ?array {
    $path = getSeoSnapshotPath();
    if (!is_file($path) || !is_readable($path)) {
        return null;
    }
    $raw = @file_get_contents($path);
    if ($raw === false || $raw === '') {
        return null;
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded) || empty($decoded['data']) || !is_array($decoded['data'])) {
        return null;
    }
    return $decoded;
}

function readSeoSnapshotFallback(): ?array {
    $decoded = readSeoSnapshotDecoded();
    return $decoded ? $decoded['data'] : null;
}

try {
    $pdo = Database::getConnection();

    // 1. GET Requests
    if ($method === 'GET') {
        $action = $_GET['action'] ?? '';
        $route = $_GET['route'] ?? '';

        // Public: Fetch all published, non-deleted SEO metadata keyed by page_route
        if ($action === 'published_map') {
            $map = fetchPublishedSeoMap($pdo);
            echo json_encode([
                'success' => true,
                'source' => 'DATABASE_LIVE',
                'count' => count($map),
                'global_bots' => getGlobalBotsFromDb($pdo),
                'data' => $map
            ], JSON_UNESCAPED_SLASHES);
            exit;
        }

        // Admin: List all SEO records for SEO Management Studio
        if ($action === 'list') {
            AuthHelper::requireAdminAuth('listing SEO management records');
            $stmt = $pdo->query("SELECT * FROM seo_metadata WHERE page_route != '__global_seo_settings__' ORDER BY category ASC, page_name ASC");
            $records = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                'success' => true,
                'source' => 'DATABASE_LIVE',
                'count' => count($records),
                'global_bots' => getGlobalBotsFromDb($pdo),
                'data' => $records
            ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            exit;
        }

        // Admin: Version history for a specific route
        if ($action === 'history') {
            AuthHelper::requireAdminAuth('viewing SEO version history');
            if (empty($route)) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'Missing route parameter.']);
                exit;
            }
            $cleanRoute = normalizeSeoRoute($route);
            $stmt = $pdo->prepare("
                SELECT id, seo_id, page_route, version, action_type, snapshot_json, change_note, changed_by, changed_at
                FROM seo_metadata_versions
                WHERE page_route = ?
                ORDER BY version DESC, changed_at DESC
                LIMIT 100
            ");
            $stmt->execute([$cleanRoute]);
            $versions = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                'success' => true,
                'route' => $cleanRoute,
                'count' => count($versions),
                'data' => $versions
            ], JSON_UNESCAPED_SLASHES);
            exit;
        }

        // Public: Fetch specific route SEO record
        if (!empty($route)) {
            $cleanRoute = normalizeSeoRoute($route);
            $stmt = $pdo->prepare("
                SELECT * FROM seo_metadata
                WHERE page_route = ? AND status = 'PUBLISHED' AND (is_deleted = 0 OR is_deleted IS NULL)
                LIMIT 1
            ");
            $stmt->execute([$cleanRoute]);
            $seoRecord = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($seoRecord) {
                echo json_encode([
                    'success' => true,
                    'source' => 'DATABASE_LIVE',
                    'route' => $cleanRoute,
                    'data' => $seoRecord
                ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
                exit;
            }

            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'No published SEO metadata found for this route.',
                'route' => $cleanRoute
            ]);
            exit;
        }

        // Admin default summary list
        AuthHelper::requireAdminAuth('SEO summary list');
        $stmt = $pdo->query("SELECT page_route, page_name, meta_title, canonical_url, status, is_deleted, version FROM seo_metadata ORDER BY page_route ASC");
        echo json_encode([
            'success' => true,
            'source' => 'DATABASE_LIVE',
            'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    }

    // 2. POST Requests — Admin SEO Mutations
    if ($method === 'POST') {
        AuthHelper::requireAdminAuth('SEO metadata mutation');
        $rawInput = file_get_contents('php://input');
        if (empty($rawInput) && php_sapi_name() === 'cli') {
            $rawInput = file_get_contents('php://stdin');
        }
        $input = json_decode($rawInput, true);
        if (!is_array($input)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Invalid JSON request payload.']);
            exit;
        }

        $action = $input['action'] ?? ($_GET['action'] ?? 'save');
        $actor = trim($input['modified_by'] ?? ($_SESSION['hl_admin_user'] ?? 'Admin Lead'));
        $actorRole = getSeoActorRole();

        // Action 2A-bis: Save Global Bot Directives (applies to all 79 routes unless overridden)
        if ($action === 'save_global_bots') {
            $bots = $input['bot_directives'] ?? [];
            if (!is_array($bots)) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'bot_directives array is required.']);
                exit;
            }
            // Safeguard: Never allow overriding/removing core robots or googlebot
            $sanitizedBots = [];
            foreach ($bots as $b) {
                $bName = trim((string)($b['name'] ?? ''));
                if ($bName === '' || strtolower($bName) === 'robots' || strtolower($bName) === 'googlebot') {
                    continue;
                }
                $sanitizedBots[] = [
                    'name' => $bName,
                    'enabled' => !empty($b['enabled']),
                    'content' => trim((string)($b['content'] ?? 'index, follow')) ?: 'index, follow'
                ];
            }

            $globalRoute = '__global_seo_settings__';
            $schemaJson = json_encode(['bot_directives' => $sanitizedBots], JSON_UNESCAPED_SLASHES);

            $pdo->beginTransaction();
            $stmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE page_route = ? LIMIT 1");
            $stmt->execute([$globalRoute]);
            $existing = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($existing) {
                recordSeoVersion($pdo, $existing, 'UPDATE', $actor, 'Updated global bot directives');
            }
            $recId = $existing ? $existing['id'] : 'seo-global-bots';
            $newVersion = $existing ? (((int)$existing['version']) + 1) : 1;

            $up = $pdo->prepare("
                INSERT INTO seo_metadata (
                    id, page_route, page_name, category, meta_title, meta_description,
                    canonical_url, robots_directive, googlebot_directive, schema_type, schema_json,
                    is_indexable, status, is_deleted, version, last_modified, modified_by
                ) VALUES (
                    ?, ?, 'Global SEO Bot Settings', 'SYSTEM', 'Global SEO Bot Settings', '',
                    'https://hexalearn.com/', 'index, follow', 'index, follow', 'WebSite', ?,
                    0, 'PUBLISHED', 0, ?, NOW(), ?
                ) ON DUPLICATE KEY UPDATE
                    schema_json = VALUES(schema_json),
                    version = VALUES(version),
                    last_modified = NOW(),
                    modified_by = VALUES(modified_by)
            ");
            $up->execute([$recId, $globalRoute, $schemaJson, $newVersion, $actor]);
            logSeoAudit($pdo, $actor, $actorRole, "Updated Global Search Engine Bot Directives (v{$newVersion})", $globalRoute, $schemaJson);
            $pdo->commit();
            writeSeoSnapshotAtomic($pdo);

            echo json_encode([
                'success' => true,
                'version' => $newVersion,
                'global_bots' => $sanitizedBots
            ], JSON_UNESCAPED_SLASHES);
            exit;
        }

        // Action 2A: Sync missing routes from client registry (INSERT IGNORE preserves existing rows)
        if ($action === 'sync_registry') {
            $routes = $input['routes'] ?? [];
            if (!is_array($routes)) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'routes array is required.']);
                exit;
            }

            $inserted = 0;
            $pdo->beginTransaction();

            $checkStmt = $pdo->prepare("SELECT id FROM seo_metadata WHERE page_route = ? LIMIT 1");
            $insStmt = $pdo->prepare("
                INSERT INTO seo_metadata (
                    id, page_route, page_name, category, meta_title, meta_description,
                    canonical_url, logical_canonical_route, dev_canonical_url, prod_canonical_url,
                    robots_directive, googlebot_directive,
                    og_title, og_description, og_url, og_image_url, og_image_alt,
                    twitter_card, twitter_title, twitter_description, twitter_image_url, twitter_image_alt,
                    schema_type, is_indexable, status, is_deleted, version, last_modified, modified_by
                ) VALUES (
                    ?, ?, ?, ?, ?, ?,
                    ?, ?, ?, ?,
                    ?, ?,
                    ?, ?, ?, ?, ?,
                    ?, ?, ?, ?, ?,
                    ?, ?, 'PUBLISHED', 0, 1, NOW(), ?
                )
            ");

            foreach ($routes as $item) {
                if (empty($item['page_route']) || empty($item['meta_title'])) continue;
                $pageRoute = normalizeSeoRoute((string)$item['page_route']);
                $checkStmt->execute([$pageRoute]);
                if ($checkStmt->fetch()) {
                    continue; // Preserve existing MySQL record
                }

                $recId = !empty($item['id']) ? (string)$item['id'] : ('seo-' . substr(md5($pageRoute), 0, 10));
                $pageName = trim((string)($item['page_name'] ?? 'Page'));
                $category = trim((string)($item['category'] ?? 'CORE'));
                $metaTitle = trim((string)$item['meta_title']);
                $metaDesc = trim((string)($item['meta_description'] ?? ''));
                $logical = trim((string)($item['logical_canonical_route'] ?? $pageRoute));
                $prodCanon = trim((string)($item['prod_canonical_url'] ?? $item['canonical_url'] ?? ('https://hexalearn.com' . $pageRoute)));
                $devCanon = trim((string)($item['dev_canonical_url'] ?? ('http://localhost:3000' . $pageRoute)));
                $robots = trim((string)($item['robots_directive'] ?? 'index, follow'));
                $googlebot = trim((string)($item['googlebot_directive'] ?? $robots));
                $ogImage = trim((string)($item['og_image_url'] ?? 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg'));
                $twitterCard = trim((string)($item['twitter_card'] ?? 'summary_large_image'));
                $schemaType = trim((string)($item['schema_type'] ?? ($pageRoute === '/' ? 'WebSite' : 'WebPage')));
                $isIndexable = isset($item['is_indexable']) ? (int)$item['is_indexable'] : (strpos($robots, 'noindex') === false ? 1 : 0);

                $insStmt->execute([
                    $recId, $pageRoute, $pageName, $category, $metaTitle, $metaDesc,
                    $prodCanon, $logical, $devCanon, $prodCanon,
                    $robots, $googlebot,
                    $item['og_title'] ?? $metaTitle, $item['og_description'] ?? $metaDesc, $prodCanon, $ogImage, $pageName,
                    $twitterCard, $item['twitter_title'] ?? $metaTitle, $item['twitter_description'] ?? $metaDesc, $ogImage, $pageName,
                    $schemaType, $isIndexable, $actor
                ]);

                $fetchStmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE id = ?");
                $fetchStmt->execute([$recId]);
                $newRow = $fetchStmt->fetch(PDO::FETCH_ASSOC);
                if ($newRow) {
                    recordSeoVersion($pdo, $newRow, 'CREATE', $actor, 'Initial sync from canonical registry');
                }
                $inserted++;
            }

            $pdo->commit();
            writeSeoSnapshotAtomic($pdo);
            echo json_encode([
                'success' => true,
                'inserted' => $inserted,
                'total_routes' => (int)$pdo->query("SELECT COUNT(*) FROM seo_metadata")->fetchColumn()
            ]);
            exit;
        }

        // Action 2B: Soft Delete (never permanently deletes)
        if ($action === 'soft_delete') {
            if (empty($input['page_route'])) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'page_route is required for soft delete.']);
                exit;
            }
            $pageRoute = normalizeSeoRoute((string)$input['page_route']);
            $note = trim((string)($input['change_note'] ?? 'Soft deleted via SEO Management Studio'));

            $pdo->beginTransaction();
            $stmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE page_route = ? LIMIT 1");
            $stmt->execute([$pageRoute]);
            $existing = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$existing) {
                $pdo->rollBack();
                http_response_code(404);
                echo json_encode(['success' => false, 'error' => 'SEO record not found.']);
                exit;
            }

            // Preserve snapshot before soft delete
            recordSeoVersion($pdo, $existing, 'SOFT_DELETE', $actor, $note);

            $newVersion = ((int)$existing['version']) + 1;
            $upd = $pdo->prepare("
                UPDATE seo_metadata
                SET is_deleted = 1,
                    deleted_at = NOW(),
                    deleted_by = ?,
                    status = 'DRAFT',
                    version = ?,
                    last_modified = NOW(),
                    modified_by = ?
                WHERE id = ?
            ");
            $upd->execute([$actor, $newVersion, $actor, $existing['id']]);

            logSeoAudit($pdo, $actor, $actorRole, "Soft-deleted SEO Config ({$pageRoute} -> v{$newVersion})", $pageRoute, 'SOFT_DELETED');
            $pdo->commit();
            writeSeoSnapshotAtomic($pdo);

            echo json_encode([
                'success' => true,
                'route' => $pageRoute,
                'version' => $newVersion,
                'is_deleted' => 1
            ]);
            exit;
        }

        // Action 2C: Restore a previous version snapshot
        if ($action === 'restore') {
            if (empty($input['page_route']) || empty($input['version_id'])) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'page_route and version_id are required for restore.']);
                exit;
            }
            $pageRoute = normalizeSeoRoute((string)$input['page_route']);
            $versionId = trim((string)$input['version_id']);

            $pdo->beginTransaction();
            $verStmt = $pdo->prepare("SELECT * FROM seo_metadata_versions WHERE id = ? AND page_route = ? LIMIT 1");
            $verStmt->execute([$versionId, $pageRoute]);
            $verRow = $verStmt->fetch(PDO::FETCH_ASSOC);

            if (!$verRow) {
                $pdo->rollBack();
                http_response_code(404);
                echo json_encode(['success' => false, 'error' => 'Version snapshot not found.']);
                exit;
            }

            $snapshot = json_decode($verRow['snapshot_json'], true);
            if (!is_array($snapshot)) {
                $pdo->rollBack();
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Corrupted version snapshot JSON.']);
                exit;
            }

            $curStmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE page_route = ? LIMIT 1");
            $curStmt->execute([$pageRoute]);
            $current = $curStmt->fetch(PDO::FETCH_ASSOC);

            // Preserve current state only if not already recorded in version history
            if ($current) {
                $chkCur = $pdo->prepare("SELECT COUNT(*) FROM seo_metadata_versions WHERE page_route = ? AND version = ?");
                $chkCur->execute([$pageRoute, (int)$current['version']]);
                if ((int)$chkCur->fetchColumn() === 0) {
                    recordSeoVersion($pdo, $current, 'UPDATE', $actor, "Auto-backup before restoring v{$verRow['version']}");
                }
            }

            $newVersion = $current ? (((int)$current['version']) + 1) : ((int)$verRow['version'] + 1);
            $restoredStatus = in_array($snapshot['status'] ?? '', ['PUBLISHED', 'DRAFT', 'IN_REVIEW']) ? $snapshot['status'] : 'PUBLISHED';

            $upd = $pdo->prepare("
                UPDATE seo_metadata
                SET page_name = ?,
                    category = ?,
                    meta_title = ?,
                    meta_description = ?,
                    canonical_url = ?,
                    logical_canonical_route = ?,
                    dev_canonical_url = ?,
                    prod_canonical_url = ?,
                    robots_directive = ?,
                    googlebot_directive = ?,
                    og_title = ?,
                    og_description = ?,
                    og_url = ?,
                    og_image_url = ?,
                    og_image_alt = ?,
                    twitter_card = ?,
                    twitter_title = ?,
                    twitter_description = ?,
                    twitter_image_url = ?,
                    twitter_image_alt = ?,
                    schema_type = ?,
                    schema_json = ?,
                    breadcrumb_json = ?,
                    local_business_json = ?,
                    is_indexable = ?,
                    status = ?,
                    is_deleted = 0,
                    deleted_at = NULL,
                    deleted_by = NULL,
                    version = ?,
                    last_modified = NOW(),
                    modified_by = ?
                WHERE page_route = ?
            ");
            $upd->execute([
                $snapshot['page_name'] ?? 'Page',
                $snapshot['category'] ?? 'CORE',
                $snapshot['meta_title'] ?? '',
                $snapshot['meta_description'] ?? '',
                $snapshot['canonical_url'] ?? ('https://hexalearn.com' . $pageRoute),
                $snapshot['logical_canonical_route'] ?? $pageRoute,
                $snapshot['dev_canonical_url'] ?? ('http://localhost:3000' . $pageRoute),
                $snapshot['prod_canonical_url'] ?? ($snapshot['canonical_url'] ?? ('https://hexalearn.com' . $pageRoute)),
                $snapshot['robots_directive'] ?? 'index, follow',
                $snapshot['googlebot_directive'] ?? 'index, follow',
                $snapshot['og_title'] ?? ($snapshot['meta_title'] ?? ''),
                $snapshot['og_description'] ?? ($snapshot['meta_description'] ?? ''),
                $snapshot['og_url'] ?? ($snapshot['canonical_url'] ?? ''),
                $snapshot['og_image_url'] ?? '',
                $snapshot['og_image_alt'] ?? '',
                $snapshot['twitter_card'] ?? 'summary_large_image',
                $snapshot['twitter_title'] ?? ($snapshot['meta_title'] ?? ''),
                $snapshot['twitter_description'] ?? ($snapshot['meta_description'] ?? ''),
                $snapshot['twitter_image_url'] ?? '',
                $snapshot['twitter_image_alt'] ?? '',
                $snapshot['schema_type'] ?? 'WebPage',
                $snapshot['schema_json'] ?? null,
                $snapshot['breadcrumb_json'] ?? null,
                $snapshot['local_business_json'] ?? null,
                (int)($snapshot['is_indexable'] ?? 1),
                $restoredStatus,
                $newVersion,
                $actor,
                $pageRoute
            ]);

            $afterStmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE page_route = ? LIMIT 1");
            $afterStmt->execute([$pageRoute]);
            $afterRow = $afterStmt->fetch(PDO::FETCH_ASSOC);
            if ($afterRow) {
                recordSeoVersion($pdo, $afterRow, 'RESTORE', $actor, "Restored from v{$verRow['version']}");
            }

            logSeoAudit($pdo, $actor, $actorRole, "Restored SEO Config ({$pageRoute} from v{$verRow['version']} -> v{$newVersion})", $pageRoute, $snapshot['meta_title'] ?? '');
            $pdo->commit();
            writeSeoSnapshotAtomic($pdo);

            echo json_encode([
                'success' => true,
                'route' => $pageRoute,
                'version' => $newVersion,
                'data' => $afterRow
            ], JSON_UNESCAPED_SLASHES);
            exit;
        }

        // Action 2D: Standard Save / Publish
        if (empty($input['page_route']) || empty($input['meta_title'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Missing required fields: page_route and meta_title are mandatory.']);
            exit;
        }

        $pageRoute = normalizeSeoRoute((string)$input['page_route']);
        $pageName = trim((string)($input['page_name'] ?? 'Custom Page'));
        $category = trim((string)($input['category'] ?? 'CUSTOM'));
        $metaTitle = trim((string)$input['meta_title']);
        $metaDesc = trim((string)($input['meta_description'] ?? ''));

        $logicalCanon = trim((string)($input['logical_canonical_route'] ?? $pageRoute));
        $devCanon = trim((string)($input['dev_canonical_url'] ?? ("http://localhost:3000{$pageRoute}")));
        $prodCanon = trim((string)($input['prod_canonical_url'] ?? ($input['canonical_url'] ?? "https://hexalearn.com{$pageRoute}")));
        $canonicalUrl = trim((string)($input['canonical_url'] ?? $prodCanon));

        $robots = trim((string)($input['robots_directive'] ?? 'index, follow'));
        $googlebot = trim((string)($input['googlebot_directive'] ?? $robots));
        $ogTitle = trim((string)($input['og_title'] ?? $metaTitle));
        $ogDesc = trim((string)($input['og_description'] ?? $metaDesc));
        $ogUrl = trim((string)($input['og_url'] ?? $canonicalUrl));
        $ogImage = trim((string)($input['og_image_url'] ?? 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg'));
        $ogImageAlt = trim((string)($input['og_image_alt'] ?? $pageName));
        $twitterCard = trim((string)($input['twitter_card'] ?? 'summary_large_image'));
        $twitterTitle = trim((string)($input['twitter_title'] ?? $metaTitle));
        $twitterDesc = trim((string)($input['twitter_description'] ?? $metaDesc));
        $twitterImage = trim((string)($input['twitter_image_url'] ?? $ogImage));
        $twitterImageAlt = trim((string)($input['twitter_image_alt'] ?? $pageName));
        $schemaType = trim((string)($input['schema_type'] ?? 'WebPage'));
        $schemaJson = !empty($input['schema_json']) ? (is_string($input['schema_json']) ? $input['schema_json'] : json_encode($input['schema_json'], JSON_UNESCAPED_SLASHES)) : null;
        $breadcrumbJson = !empty($input['breadcrumb_json']) ? (is_string($input['breadcrumb_json']) ? $input['breadcrumb_json'] : json_encode($input['breadcrumb_json'], JSON_UNESCAPED_SLASHES)) : null;
        $localBusinessJson = !empty($input['local_business_json']) ? (is_string($input['local_business_json']) ? $input['local_business_json'] : json_encode($input['local_business_json'], JSON_UNESCAPED_SLASHES)) : null;
        $isIndexable = isset($input['is_indexable']) ? (int)$input['is_indexable'] : (strpos($robots, 'noindex') === false ? 1 : 0);
        $status = in_array($input['status'] ?? '', ['PUBLISHED', 'DRAFT', 'IN_REVIEW']) ? $input['status'] : 'PUBLISHED';
        $changeNote = trim((string)($input['change_note'] ?? "Updated SEO configuration ({$status})"));

        $pdo->beginTransaction();

        $stmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE page_route = ? LIMIT 1");
        $stmt->execute([$pageRoute]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            // Ensure previous version is preserved in history if not already recorded
            $chkPrev = $pdo->prepare("SELECT COUNT(*) FROM seo_metadata_versions WHERE page_route = ? AND version = ?");
            $chkPrev->execute([$pageRoute, (int)$existing['version']]);
            if ((int)$chkPrev->fetchColumn() === 0) {
                recordSeoVersion($pdo, $existing, 'UPDATE', $existing['modified_by'] ?: $actor, 'Preserved prior version');
            }
        }

        $recordId = $existing ? $existing['id'] : ('seo-' . substr(md5($pageRoute), 0, 10));
        $newVersion = $existing ? (((int)$existing['version']) + 1) : 1;

        $upsertSql = "INSERT INTO seo_metadata (
            id, page_route, page_name, category, meta_title, meta_description,
            canonical_url, logical_canonical_route, dev_canonical_url, prod_canonical_url,
            robots_directive, googlebot_directive, og_title, og_description, og_url, og_image_url, og_image_alt,
            twitter_card, twitter_title, twitter_description, twitter_image_url, twitter_image_alt,
            schema_type, schema_json, breadcrumb_json, local_business_json,
            is_indexable, status, is_deleted, deleted_at, deleted_by, version, last_modified, modified_by
        ) VALUES (
            ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, 0, NULL, NULL, ?, NOW(), ?
        ) ON DUPLICATE KEY UPDATE
            page_name = VALUES(page_name),
            category = VALUES(category),
            meta_title = VALUES(meta_title),
            meta_description = VALUES(meta_description),
            canonical_url = VALUES(canonical_url),
            logical_canonical_route = VALUES(logical_canonical_route),
            dev_canonical_url = VALUES(dev_canonical_url),
            prod_canonical_url = VALUES(prod_canonical_url),
            robots_directive = VALUES(robots_directive),
            googlebot_directive = VALUES(googlebot_directive),
            og_title = VALUES(og_title),
            og_description = VALUES(og_description),
            og_url = VALUES(og_url),
            og_image_url = VALUES(og_image_url),
            og_image_alt = VALUES(og_image_alt),
            twitter_card = VALUES(twitter_card),
            twitter_title = VALUES(twitter_title),
            twitter_description = VALUES(twitter_description),
            twitter_image_url = VALUES(twitter_image_url),
            twitter_image_alt = VALUES(twitter_image_alt),
            schema_type = VALUES(schema_type),
            schema_json = VALUES(schema_json),
            breadcrumb_json = VALUES(breadcrumb_json),
            local_business_json = VALUES(local_business_json),
            is_indexable = VALUES(is_indexable),
            status = VALUES(status),
            is_deleted = 0,
            deleted_at = NULL,
            deleted_by = NULL,
            version = VALUES(version),
            last_modified = NOW(),
            modified_by = VALUES(modified_by)";

        $upsertStmt = $pdo->prepare($upsertSql);
        $upsertStmt->execute([
            $recordId, $pageRoute, $pageName, $category, $metaTitle, $metaDesc,
            $canonicalUrl, $logicalCanon, $devCanon, $prodCanon,
            $robots, $googlebot, $ogTitle, $ogDesc, $ogUrl, $ogImage, $ogImageAlt,
            $twitterCard, $twitterTitle, $twitterDesc, $twitterImage, $twitterImageAlt,
            $schemaType, $schemaJson, $breadcrumbJson, $localBusinessJson,
            $isIndexable, $status, $newVersion, $actor
        ]);

        $newStmt = $pdo->prepare("SELECT * FROM seo_metadata WHERE id = ? LIMIT 1");
        $newStmt->execute([$recordId]);
        $savedRow = $newStmt->fetch(PDO::FETCH_ASSOC);
        if ($savedRow) {
            recordSeoVersion($pdo, $savedRow, $existing ? 'UPDATE' : 'CREATE', $actor, $changeNote);
        }

        logSeoAudit($pdo, $actor, $actorRole, "Updated SEO Metadata ({$pageRoute} -> v{$newVersion})", $pageRoute, $metaTitle);
        $pdo->commit();
        writeSeoSnapshotAtomic($pdo);

        echo json_encode([
            'success' => true,
            'source' => 'DATABASE_TRANSACTION_COMMITTED',
            'id' => $recordId,
            'route' => $pageRoute,
            'version' => $newVersion,
            'status' => $status,
            'meta_title' => $metaTitle
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    }

    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
} catch (Exception $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    if ($method !== 'GET') {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'SEO database operation failed: ' . $e->getMessage()]);
        exit;
    }
    if ($method === 'GET') {
        $action = $_GET['action'] ?? '';
        $route = $_GET['route'] ?? '';
        $snapshotDecoded = readSeoSnapshotDecoded();
        $snapshotMap = $snapshotDecoded ? $snapshotDecoded['data'] : null;

        if ($action === 'published_map' && $snapshotMap !== null) {
            echo json_encode([
                'success' => true,
                'source' => 'SERVER_JSON_SNAPSHOT_FALLBACK',
                'count' => count($snapshotMap),
                'global_bots' => $snapshotDecoded['global_bots'] ?? [],
                'data' => $snapshotMap
            ], JSON_UNESCAPED_SLASHES);
            exit;
        }

        if (!empty($route) && $snapshotMap !== null) {
            $cleanRoute = normalizeSeoRoute($route);
            if (isset($snapshotMap[$cleanRoute])) {
                echo json_encode([
                    'success' => true,
                    'source' => 'SERVER_JSON_SNAPSHOT_FALLBACK',
                    'route' => $cleanRoute,
                    'data' => $snapshotMap[$cleanRoute]
                ], JSON_UNESCAPED_SLASHES);
                exit;
            }
        }
    }

    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'SEO database query failed: ' . $e->getMessage()]);
    exit;
}
