<?php
/**
 * HexaLearn Enterprise Secure Resume Download Endpoint
 * Forces browser download for candidate resume attachments
 */

require_once __DIR__ . '/../auth_helper.php';

// Allow CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Admin-Token');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if (empty($_GET) && !empty($_SERVER['QUERY_STRING'])) {
    parse_str($_SERVER['QUERY_STRING'], $_GET);
}

$file = $_GET['file'] ?? '';
if (empty($file)) {
    http_response_code(400);
    die('Invalid request: Missing file parameter.');
}

// Sanitize filename to prevent directory traversal
$cleanFile = basename($file);
$ext = strtolower(pathinfo($cleanFile, PATHINFO_EXTENSION));
$allowedExts = ['pdf', 'doc', 'docx', 'rtf', 'txt', 'png', 'jpg', 'jpeg'];

if (!in_array($ext, $allowedExts)) {
    http_response_code(403);
    die('Forbidden: Invalid file type.');
}

// Enforce authentication or valid signed token verification
if (!AuthHelper::verifyDownloadAuth($cleanFile)) {
    http_response_code(403);
    die('Forbidden: Unauthorized document access. Valid administrative session or cryptographic signed token required.');
}

// Search candidate directories
$searchPaths = [
    __DIR__ . '/../uploads/resumes/' . $cleanFile,
    dirname(__DIR__) . '/uploads/resumes/' . $cleanFile,
    __DIR__ . '/../../uploads/resumes/' . $cleanFile,
    __DIR__ . '/../../../uploads/resumes/' . $cleanFile,
];

$filePath = null;
foreach ($searchPaths as $path) {
    if (file_exists($path) && is_file($path)) {
        $filePath = realpath($path);
        break;
    }
}

if (!$filePath || !file_exists($filePath)) {
    http_response_code(404);
    echo "<!DOCTYPE html><html><body style='font-family: sans-serif; text-align: center; padding: 50px;'>";
    echo "<h2>Resume File Not Found</h2>";
    echo "<p>The requested resume file (<strong>" . htmlspecialchars($cleanFile, ENT_QUOTES, 'UTF-8') . "</strong>) could not be located or has expired.</p>";
    echo "<p>Please contact <a href='mailto:contact-us@hexalearn.com'>contact-us@hexalearn.com</a> for assistance.</p>";
    echo "</body></html>";
    exit;
}

// Determine MIME type
$mimeTypes = [
    'pdf' => 'application/pdf',
    'doc' => 'application/msword',
    'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'rtf' => 'application/rtf',
    'txt' => 'text/plain',
    'png' => 'image/png',
    'jpg' => 'image/jpeg',
    'jpeg' => 'image/jpeg'
];
$mime = $mimeTypes[$ext] ?? 'application/octet-stream';

// Clear output buffers
if (ob_get_level()) {
    ob_end_clean();
}

header('Content-Description: File Transfer');
header('Content-Type: ' . $mime);
header('Content-Disposition: attachment; filename="' . basename($filePath) . '"');
header('Expires: 0');
header('Cache-Control: must-revalidate, post-check=0, pre-check=0');
header('Pragma: public');
header('Content-Length: ' . filesize($filePath));

readfile($filePath);
exit;
