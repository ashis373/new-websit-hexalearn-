<?php
/**
 * HexaLearn Enterprise Lead & Consultation Intake API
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

$name = trim($data['name'] ?? '');
$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = trim($data['phone'] ?? '');
$department = trim($data['department'] ?? 'General Consultation');
$organization = trim($data['organization'] ?? '');
$message = trim($data['message'] ?? '');

if (empty($name) || !$email || empty($message)) {
    http_response_code(422);
    echo json_encode([
        'status' => 'error',
        'message' => 'Please provide your name, a valid email address, and your message/project details.'
    ]);
    exit;
}

$leadData = [
    'id' => 'LEAD-' . strtoupper(uniqid()),
    'timestamp' => date('c'),
    'name' => htmlspecialchars($name, ENT_QUOTES, 'UTF-8'),
    'email' => $email,
    'phone' => htmlspecialchars($phone, ENT_QUOTES, 'UTF-8'),
    'organization' => htmlspecialchars($organization, ENT_QUOTES, 'UTF-8'),
    'department' => htmlspecialchars($department, ENT_QUOTES, 'UTF-8'),
    'message' => htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
    'ipAddress' => $_SERVER['REMOTE_ADDR'] ?? 'UNKNOWN'
];

$storageDir = __DIR__ . '/../data';
if (!is_dir($storageDir)) {
    mkdir($storageDir, 0755, true);
}

$leadsFile = $storageDir . '/leads.json';
$existingLeads = [];
if (file_exists($leadsFile)) {
    $existingLeads = json_decode(file_get_contents($leadsFile), true) ?: [];
}
$existingLeads[] = $leadData;
file_put_contents($leadsFile, json_encode($existingLeads, JSON_PRETTY_PRINT));

http_response_code(200);
echo json_encode([
    'status' => 'success',
    'message' => 'Thank you for connecting with HexaLearn. Our domain experts will get back to you shortly.',
    'leadId' => $leadData['id']
]);
