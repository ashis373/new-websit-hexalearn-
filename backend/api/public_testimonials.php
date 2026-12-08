<?php
/**
 * HexaLearn Enterprise Public Testimonials API
 * Stage 1: Read-Only, Filtered, Cached Public Testimonials Endpoint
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
    header('Access-Control-Allow-Methods: GET, OPTIONS');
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

    // Query strictly published testimonials with optional service or industry filter
    $serviceFilter = isset($_GET['service']) ? trim($_GET['service']) : '';
    $industryFilter = isset($_GET['industry']) ? trim($_GET['industry']) : '';

    $sql = "
        SELECT 
            t.id,
            t.client_name,
            t.role_title,
            t.company_name,
            t.company_industry,
            t.country,
            t.quote_text,
            t.display_order,
            t.results_json,
            t.version,
            t.published_version,
            t.updated_at
        FROM `testimonials` t
    ";

    $params = [];
    $where = ["t.`status` = 'PUBLISHED'"];

    if (!empty($serviceFilter)) {
        $sql .= " INNER JOIN `testimonial_service_mappings` tsm ON t.id = tsm.testimonial_id ";
        $where[] = "tsm.service_id = ?";
        $params[] = $serviceFilter;
    }

    if (!empty($industryFilter)) {
        $sql .= " INNER JOIN `testimonial_industry_mappings` tim ON t.id = tim.testimonial_id ";
        $where[] = "tim.industry_id = ?";
        $params[] = $industryFilter;
    }

    $sql .= " WHERE " . implode(" AND ", $where);
    $sql .= " ORDER BY t.`display_order` ASC, t.`id` ASC ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $testimonials = [];
    $maxModifiedTime = 0;

    foreach ($rows as $row) {
        $rawResults = $row['results_json'];
        $decodedResults = is_string($rawResults) ? json_decode($rawResults, true) : $rawResults;
        
        $validatedResults = [];
        if (is_array($decodedResults)) {
            foreach ($decodedResults as $res) {
                if (is_array($res) && !empty($res['metric']) && !empty($res['metricLabel'])) {
                    $validatedResults[] = [
                        'metric' => htmlspecialchars((string)$res['metric'], ENT_QUOTES, 'UTF-8'),
                        'metricLabel' => htmlspecialchars((string)$res['metricLabel'], ENT_QUOTES, 'UTF-8'),
                        'desc' => htmlspecialchars((string)($res['desc'] ?? ''), ENT_QUOTES, 'UTF-8')
                    ];
                }
            }
        }

        $testimonials[] = [
            'id' => $row['id'],
            'client' => $row['client_name'],
            'role' => $row['role_title'] ?? '',
            'company' => $row['company_name'] ?? '',
            'industry' => $row['company_industry'],
            'country' => $row['country'] ?? '',
            'quote' => $row['quote_text'],
            'displayOrder' => (int)$row['display_order'],
            'results' => $validatedResults,
            'version' => (int)$row['published_version']
        ];

        $modTime = !empty($row['updated_at']) ? strtotime($row['updated_at']) : 0;
        if ($modTime > $maxModifiedTime) {
            $maxModifiedTime = $modTime;
        }
    }

    // Generate deterministic ETag
    $etagPayload = md5(json_encode($testimonials) . '_' . $maxModifiedTime);
    $etag = '"' . $etagPayload . '"';

    // HTTP Caching Headers
    header("ETag: {$etag}");
    header('Cache-Control: public, max-age=3600, stale-while-revalidate=86400');
    if ($maxModifiedTime > 0) {
        header('Last-Modified: ' . gmdate('D, d M Y H:i:s GMT', $maxModifiedTime));
    }

    // Check If-None-Match header
    if (isset($_SERVER['HTTP_IF_NONE_MATCH']) && trim($_SERVER['HTTP_IF_NONE_MATCH']) === $etag) {
        http_response_code(304);
        exit;
    }

    $response = [
        'success' => true,
        'source' => 'DATABASE_PUBLISHED',
        'count' => count($testimonials),
        'etag' => $etagPayload,
        'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
        'testimonials' => $testimonials
    ];

    echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'source' => 'ERROR_STATE',
        'error' => 'Unable to retrieve published testimonials: ' . $e->getMessage(),
        'timestamp' => gmdate('Y-m-d\TH:i:s\Z')
    ]);
    exit;
}
