<?php
/**
 * HexaLearn Enterprise Backend API Dispatcher
 */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

if (strpos($requestUri, '/api/contact') !== false) {
    require_once __DIR__ . '/api/contact.php';
    exit;
}

if (strpos($requestUri, '/api/newsletter') !== false) {
    require_once __DIR__ . '/api/newsletter.php';
    exit;
}

if (strpos($requestUri, '/api/data') !== false) {
    require_once __DIR__ . '/api/data.php';
    exit;
}

echo json_encode([
    'status' => 'success',
    'service' => 'HexaLearn Enterprise API Engine',
    'version' => '2.0.0',
    'verifiedMetrics' => [
        'yearsInBusiness' => '15+',
        'clientsAcrossSectors' => '120+',
        'projects' => '7290',
        'eLearningModules' => '14306',
        'courseConversions' => '7496',
        'html5Widgets' => '1544',
        'animations' => '8590',
        'translations' => '9923',
        'isoCertified' => ['ISO 9001:2015', 'ISO 27001:2022']
    ],
    'departments' => ['eLearning', 'Software', 'Multimedia', 'Digital Marketing', 'QA & Testing']
]);
