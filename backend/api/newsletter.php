<?php
/**
 * HexaLearn Enterprise Newsletter Subscription API
 */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed. Use POST.']);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    $data = $_POST;
}

$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);

if (!$email) {
    http_response_code(422);
    echo json_encode(['status' => 'error', 'message' => 'Please provide a valid email address.']);
    exit;
}

$storageDir = __DIR__ . '/../data';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0755, true);
}

$subFile = $storageDir . '/subscribers.json';
$existing = [];
if (file_exists($subFile)) {
    $existing = json_decode(file_get_contents($subFile), true) ?: [];
}

if (!in_array($email, array_column($existing, 'email'))) {
    $existing[] = [
        'email' => $email,
        'subscribedAt' => date('c')
    ];
    file_put_contents($subFile, json_encode($existing, JSON_PRETTY_PRINT));
}

http_response_code(200);
echo json_encode([
    'status' => 'success',
    'message' => 'Thank you for subscribing to HexaLearn Insights.'
]);
