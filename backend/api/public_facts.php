<?php
/**
 * HexaLearn Enterprise Public Business Facts API
 * Phase 1 & 2: High-Performance, Cached, Read-Only Semantic Fact Endpoint
 * Computes Dynamic ETag based on MAX(last_modified) and Published Fact Count
 */

require_once __DIR__ . '/../db.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// Controlled CORS
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = [
    'http://localhost',
    'http://127.0.0.1',
    'http://192.168.',
    'https://hexalearn.com'
];
$isAllowedOrigin = false;
foreach ($allowedOrigins as $ao) {
    if (str_starts_with($origin, $ao)) {
        $isAllowedOrigin = true;
        break;
    }
}
if ($isAllowedOrigin) {
    header("Access-Control-Allow-Origin: {$origin}");
    header('Access-Control-Allow-Methods: GET, OPTIONS, HEAD');
    header('Access-Control-Allow-Headers: Content-Type, If-None-Match');
}

$requestMethod = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($requestMethod === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($requestMethod !== 'GET' && $requestMethod !== 'HEAD') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'error' => 'Method not allowed. Use GET.'
    ]);
    exit;
}

try {
    $pdo = Database::getConnection();

    // Query strictly published business facts with complete semantic state
    $stmt = $pdo->query("
        SELECT 
            `key`, 
            `title`, 
            `category`, 
            `display_value`, 
            `data_type`,
            `raw_numeric`, 
            `prefix`, 
            `qualifier`,
            `suffix`, 
            `unit`, 
            `display_override`,
            `published_version`,
            `last_modified`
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

    // Generate dynamic ETag based on payload contents and max modification timestamp
    $etagPayload = md5(json_encode($facts) . '_' . $maxModifiedTime . '_' . count($facts));
    $etag = '"' . $etagPayload . '"';

    // HTTP Caching Headers
    header("ETag: {$etag}");
    header('Cache-Control: public, max-age=60, stale-while-revalidate=300, must-revalidate');
    if ($maxModifiedTime > 0) {
        header('Last-Modified: ' . gmdate('D, d M Y H:i:s GMT', $maxModifiedTime));
    }

    // Check If-None-Match header from client for 304 response
    if (isset($_SERVER['HTTP_IF_NONE_MATCH'])) {
        $clientEtag = trim($_SERVER['HTTP_IF_NONE_MATCH']);
        if ($clientEtag === $etag || $clientEtag === $etagPayload) {
            http_response_code(304);
            exit;
        }
    }

    $response = [
        'success' => true,
        'source' => 'DATABASE_PUBLISHED',
        'count' => count($facts),
        'etag' => $etagPayload,
        'last_modified' => $maxModifiedTime > 0 ? gmdate('Y-m-d\TH:i:s\Z', $maxModifiedTime) : null,
        'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
        'facts' => $facts
    ];

    echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'source' => 'ERROR_STATE',
        'error' => 'Unable to retrieve published business facts: ' . $e->getMessage(),
        'timestamp' => gmdate('Y-m-d\TH:i:s\Z')
    ]);
    exit;
}
