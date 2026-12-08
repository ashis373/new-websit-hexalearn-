<?php
/**
 * HexaLearn Website Development Progress & QA Tracker API
 * Dedicated Standalone Backend Handler
 */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../auth_helper.php';

// JSON backup store fallback path if database is unavailable
$jsonBackupFile = __DIR__ . '/tracker_data.json';

function getPdoConnection() {
    try {
        return Database::getConnection();
    } catch (Exception $e) {
        return null;
    }
}

function ensureTrackerTable($pdo) {
    if (!$pdo) return false;
    try {
        $sql = "CREATE TABLE IF NOT EXISTS `website_page_tracker` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `page_name` VARCHAR(191) NOT NULL,
            `route_path` VARCHAR(191) NOT NULL,
            `page_type` VARCHAR(50) NOT NULL DEFAULT 'Core',
            `content_status` VARCHAR(50) NOT NULL DEFAULT 'not_started',
            `multimedia_status` VARCHAR(50) NOT NULL DEFAULT 'not_started',
            `development_status` VARCHAR(50) NOT NULL DEFAULT 'not_started',
            `qa_status` VARCHAR(50) NOT NULL DEFAULT 'not_started',
            `overall_status` VARCHAR(50) NOT NULL DEFAULT 'Not Started',
            `owner` VARCHAR(100) NOT NULL DEFAULT 'Anup',
            `next_action` VARCHAR(255) NULL,
            `attention_note` VARCHAR(255) NULL,
            `attention_team` VARCHAR(100) NULL,
            `attention_time` VARCHAR(50) NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX (`page_type`),
            INDEX (`overall_status`),
            INDEX (`owner`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";
        
        $pdo->exec($sql);
        
        // Check if empty, then seed
        $stmt = $pdo->query("SELECT COUNT(*) FROM `website_page_tracker`");
        $count = $stmt->fetchColumn();
        if ($count == 0) {
            seedInitialTrackerPages($pdo);
        }
        return true;
    } catch (Exception $e) {
        error_log("Tracker Table error: " . $e->getMessage());
        return false;
    }
}

function getSeedPages() {
    return [
        ['Home', '/', 'Core', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['About HexaLearn', '/company/about-hexalearn', 'Core', 'completed', 'in_progress', 'completed', 'not_started', 'QA', 'Anup', 'QA review', 'Content revision', 'Content Team', 'Today'],
        ['Contact', '/contact', 'Core', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Software Engineering — Landing', '/services/software', 'Service', 'completed', 'in_progress', 'completed', 'completed', 'Development', 'Anup', 'Fix responsive issues', 'Responsive QA pending', 'Anup', 'Today'],
        ['eLearning', '/services/elearning', 'Service', 'in_progress', 'not_started', 'not_started', 'blocked', 'Blocked', 'Content', 'Finalize content', 'Content pending', 'Content Team', '2 days ago'],
        ['Digital Marketing', '/services/digital-marketing', 'Service', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Anup', 'QA setup', null, null, null],
        ['Multimedia Studio', '/services/multimedia', 'Service', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Multimedia', 'Upload assets', null, null, null],
        ['QA Services', '/services/qa', 'Service', 'completed', 'in_progress', 'in_progress', 'not_started', 'QA', 'Priyaranjan', 'QA testing', 'QA issues', 'QA Team', '1 day ago'],
        ['Industries Overview', '/industries', 'Core', 'completed', 'in_progress', 'in_progress', 'not_started', 'QA', 'Anup', 'Prepare content', null, null, null],
        ['Careers & Culture', '/company/careers', 'Core', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Anup', 'QA review', 'QA review pending', 'QA Team', '1 day ago'],
        ['Why HexaLearn', '/why-hexalearn', 'Core', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Global Presence', '/company/global-presence', 'Core', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['How We Work', '/company/how-we-work', 'Core', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Our Expertise', '/our-expertise', 'Core', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Quality & Security', '/company/quality-security', 'Core', 'completed', 'in_progress', 'completed', 'not_started', 'QA', 'Priyaranjan', 'QA testing', 'QA sign-off pending', 'QA Team', '1 day ago'],
        ['Case Studies Library', '/resources/case-studies', 'Resource', 'completed', 'in_progress', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Case Study: Amazon ATROPS', '/resources/case-studies/amazon-systems-training', 'Resource', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Case Study: Financial Compliance', '/resources/case-studies/global-fintech-security', 'Resource', 'completed', 'completed', 'completed', 'in_progress', 'QA', 'Priyaranjan', 'Review gating', null, null, null],
        ['Case Study: Healthcare Simulation', '/resources/case-studies/healthcare-clinical-training', 'Resource', 'completed', 'in_progress', 'completed', 'in_progress', 'QA', 'Anup', 'Client review', null, null, null],
        ['Insights & Articles', '/resources/insights', 'Resource', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Glossary & Standards', '/resources/glossary', 'Resource', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Soumya', 'Verify terms', null, null, null],
        ['Industry: Banking & Financial Services', '/industries/bfsi', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Healthcare & Life Sciences', '/industries/healthcare-life-sciences', 'Industry', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Multimedia', '3D asset review', 'Images required', 'Multimedia', '1 day ago'],
        ['Industry: Pharmaceuticals & Clinical', '/industries/pharmaceuticals', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Automotive & Advanced Manufacturing', '/industries/automotive-manufacturing', 'Industry', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Anup', 'Responsive QA', null, null, null],
        ['Industry: Technology & Software', '/industries/technology-software', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Education & EdTech', '/industries/education-edtech', 'Industry', 'completed', 'completed', 'in_progress', 'not_started', 'Development', 'Anup', 'Connect database', null, null, null],
        ['Industry: Retail & Consumer Goods', '/industries/retail-consumer', 'Industry', 'completed', 'completed', 'in_progress', 'not_started', 'Development', 'Anup', 'Catalog sync', null, null, null],
        ['Industry: Logistics & Supply Chain', '/industries/logistics-supply-chain', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Energy & Utilities', '/industries/energy-utilities', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Professional Services', '/industries/professional-services', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Aviation & Aerospace', '/industries/aviation-aerospace', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Industry: Real Estate & Infrastructure', '/industries/real-estate-infrastructure', 'Industry', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Custom eLearning Courseware', '/services/elearning/custom-elearning', 'Service', 'completed', 'completed', 'in_progress', 'not_started', 'Development', 'Anup', 'Interactive demos', null, null, null],
        ['Microlearning & Rapid Content', '/services/elearning/microlearning', 'Service', 'completed', 'in_progress', 'not_started', 'not_started', 'Content', 'Soumya', 'Draft script', null, null, null],
        ['Mobile Learning Solutions', '/services/elearning/mobile-learning', 'Service', 'completed', 'completed', 'completed', 'in_progress', 'QA', 'Priyaranjan', 'Device testing', null, null, null],
        ['Gamification & Scenarios', '/services/elearning/gamification', 'Service', 'in_progress', 'in_progress', 'not_started', 'not_started', 'Content', 'Soumya', 'Game mechanics', null, null, null],
        ['Translation & Localization', '/services/elearning/localization', 'Service', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Anup', 'RTL layout test', null, null, null],
        ['Accessibility & 508 Remediation', '/services/elearning/accessibility', 'Service', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Priyaranjan', '—', null, null, null],
        ['LMS Migration & Architecture', '/services/elearning/lms-integration', 'Service', 'completed', 'completed', 'in_progress', 'not_started', 'Development', 'Anup', 'API hooks', null, null, null],
        ['Interactive Video & VR', '/services/elearning/interactive-video', 'Service', 'completed', 'in_progress', 'not_started', 'not_started', 'Content', 'Multimedia', 'Video encode', null, null, null],
        ['eLearning Demos', '/elearning/demos', 'Service', 'completed', 'completed', 'completed', 'in_progress', 'QA', 'Priyaranjan', 'Final QA pass', null, null, null],
        ['Web Application Development', '/services/software/web-application-development', 'Service', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Custom Software Solutions', '/services/software/custom-software', 'Service', 'completed', 'completed', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Enterprise Cloud Architecture', '/services/software/cloud-architecture', 'Service', 'completed', 'completed', 'in_progress', 'not_started', 'Development', 'Anup', 'Terraform blueprint', null, null, null],
        ['API & System Integration', '/services/software/api-integration', 'Service', 'completed', 'completed', 'completed', 'in_progress', 'QA', 'Anup', 'Postman validation', null, null, null],
        ['Legacy Code Modernization', '/services/software/legacy-modernization', 'Service', 'completed', 'in_progress', 'in_progress', 'not_started', 'Development', 'Anup', 'Refactor routes', null, null, null],
        ['Privacy Policy', '/privacy-policy', 'Other', 'completed', 'not_started', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Terms of Service', '/terms', 'Other', 'completed', 'not_started', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Disclaimer', '/disclaimer', 'Other', 'completed', 'not_started', 'completed', 'completed', 'Complete', 'Anup', '—', null, null, null],
        ['Sitemap', '/sitemap', 'Other', 'completed', 'not_started', 'not_started', 'not_started', 'Not Started', 'Anup', 'Generate XML', null, null, null]
    ];
}

function seedInitialTrackerPages($pdo) {
    $pages = getSeedPages();
    $stmt = $pdo->prepare("INSERT INTO `website_page_tracker` 
        (`page_name`, `route_path`, `page_type`, `content_status`, `multimedia_status`, `development_status`, `qa_status`, `overall_status`, `owner`, `next_action`, `attention_note`, `attention_team`, `attention_time`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    
    foreach ($pages as $p) {
        $stmt->execute($p);
    }
}

function loadBackupJson() {
    global $jsonBackupFile;
    if (file_exists($jsonBackupFile)) {
        $data = json_decode(file_get_contents($jsonBackupFile), true);
        if ($data && is_array($data)) return $data;
    }
    // Seed default array
    $pages = getSeedPages();
    $records = [];
    $id = 1;
    foreach ($pages as $p) {
        $records[] = [
            'id' => $id++,
            'page_name' => $p[0],
            'route_path' => $p[1],
            'page_type' => $p[2],
            'content_status' => $p[3],
            'multimedia_status' => $p[4],
            'development_status' => $p[5],
            'qa_status' => $p[6],
            'overall_status' => $p[7],
            'owner' => $p[8],
            'next_action' => $p[9],
            'attention_note' => $p[10],
            'attention_team' => $p[11],
            'attention_time' => $p[12],
            'updated_at' => date('Y-m-d H:i:s')
        ];
    }
    file_put_contents($jsonBackupFile, json_encode($records, JSON_PRETTY_PRINT));
    return $records;
}

function saveBackupJson($records) {
    global $jsonBackupFile;
    file_put_contents($jsonBackupFile, json_encode($records, JSON_PRETTY_PRINT));
}

$metaFile = __DIR__ . '/tracker_meta.json';

function getTrackerMeta() {
    global $metaFile;
    if (file_exists($metaFile)) {
        $data = json_decode(file_get_contents($metaFile), true);
        if ($data && is_array($data)) return $data;
    }
    return [
        'last_updated' => date('d M Y, h:i A'),
        'last_updated_by' => 'Anup'
    ];
}

function updateTrackerMeta($byUser = null) {
    global $metaFile;
    $meta = [
        'last_updated' => date('d M Y, h:i A'),
        'last_updated_by' => !empty($byUser) ? trim($byUser) : 'Anup'
    ];
    file_put_contents($metaFile, json_encode($meta, JSON_PRETTY_PRINT));
    return $meta;
}

// -------------------------------------------------------------
// ROUTE EXECUTION
// -------------------------------------------------------------
$pdo = getPdoConnection();
$hasDb = ensureTrackerTable($pdo);

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// GET: Fetch Tracker Dashboard Data
if ($method === 'GET') {
    $records = [];
    if ($hasDb && $pdo) {
        $stmt = $pdo->query("SELECT * FROM `website_page_tracker` ORDER BY `id` ASC");
        $records = $stmt->fetchAll(PDO::FETCH_ASSOC);
    } else {
        $records = loadBackupJson();
    }

    // Compute Stats
    $total = count($records);
    $contentReady = 0;
    $devDone = 0;
    $qaDone = 0;
    $fullyCompleted = 0;
    $inProgress = 0;
    $blocked = 0;
    $notStarted = 0;
    $attention = [];

    foreach ($records as $r) {
        if ($r['content_status'] === 'completed') $contentReady++;
        if ($r['development_status'] === 'completed') $devDone++;
        if ($r['qa_status'] === 'completed') $qaDone++;
        
        $overall = strtolower($r['overall_status']);
        if ($overall === 'complete' || $overall === 'completed') {
            $fullyCompleted++;
        } elseif ($overall === 'blocked') {
            $blocked++;
        } elseif ($overall === 'not started' || $overall === 'not_started') {
            $notStarted++;
        } else {
            $inProgress++;
        }

        if (!empty($r['attention_note'])) {
            $attention[] = [
                'id' => $r['id'],
                'page_name' => $r['page_name'],
                'note' => $r['attention_note'],
                'team' => $r['attention_team'] ?? $r['owner'],
                'time' => $r['attention_time'] ?? 'Recent'
            ];
        }
    }

    $progressPercent = $total > 0 ? round(($fullyCompleted / $total) * 100) : 0;
    $meta = getTrackerMeta();

    echo json_encode([
        'status' => 'success',
        'data_source' => $hasDb ? 'mysql' : 'json_fallback',
        'last_updated' => $meta['last_updated'],
        'last_updated_by' => $meta['last_updated_by'],
        'stats' => [
            'total_pages' => $total,
            'content_ready' => $contentReady,
            'dev_done' => $devDone,
            'qa_done' => $qaDone,
            'fully_completed' => $fullyCompleted,
            'in_progress' => $inProgress,
            'blocked' => $blocked,
            'not_started' => $notStarted,
            'progress_percent' => $progressPercent
        ],
        'attention_required' => $attention,
        'pages' => $records
    ]);
    exit;
}

// POST or PUT: Update, Create, Bulk-update
if ($method === 'POST' || $method === 'PUT') {
    AuthHelper::requireAdminAuth('modifying development tracker');
    $raw = file_get_contents('php://input');
    $payload = json_decode($raw, true) ?: $_POST;

    $updatedBy = $payload['last_updated_by'] ?? $payload['updated_by'] ?? null;
    if (!empty($updatedBy)) {
        updateTrackerMeta($updatedBy);
    }

    // Reset / Re-seed action
    if ($action === 'reset_demo') {
        if ($hasDb && $pdo) {
            $pdo->exec("TRUNCATE TABLE `website_page_tracker`");
            seedInitialTrackerPages($pdo);
        } else {
            @unlink($jsonBackupFile);
            loadBackupJson();
        }
        echo json_encode(['status' => 'success', 'message' => 'Tracker demo dataset successfully reset']);
        exit;
    }

    // Create new page
    if ($action === 'add_page') {
        $allowed = [
            'page_name', 'route_path', 'page_type', 
            'content_status', 'multimedia_status', 'development_status', 'qa_status', 
            'overall_status', 'owner', 'next_action', 
            'attention_note', 'attention_team', 'attention_time'
        ];
        
        $fields = [];
        $params = [];
        $placeholders = [];
        foreach ($allowed as $f) {
            $fields[] = "`$f`";
            $placeholders[] = ":$f";
            $params[":$f"] = $payload[$f] ?? null;
        }

        if ($hasDb && $pdo) {
            $sql = "INSERT INTO `website_page_tracker` (" . implode(', ', $fields) . ") VALUES (" . implode(', ', $placeholders) . ")";
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $newId = $pdo->lastInsertId();
        } else {
            $records = loadBackupJson();
            $maxId = 0;
            foreach ($records as $r) {
                if ($r['id'] > $maxId) $maxId = $r['id'];
            }
            $newId = $maxId + 1;
            
            $newRec = ['id' => $newId];
            foreach ($allowed as $f) {
                $newRec[$f] = $payload[$f] ?? null;
            }
            $newRec['updated_at'] = date('Y-m-d H:i:s');
            $records[] = $newRec;
            saveBackupJson($records);
        }

        echo json_encode(['status' => 'success', 'message' => 'New page added successfully', 'id' => $newId]);
        exit;
    }

    // Update single page
    $id = intval($payload['id'] ?? 0);
    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Valid Page ID required']);
        exit;
    }

    $fields = [];
    $params = [];
    $allowed = [
        'page_name', 'route_path', 'page_type', 
        'content_status', 'multimedia_status', 'development_status', 'qa_status', 
        'overall_status', 'owner', 'next_action', 
        'attention_note', 'attention_team', 'attention_time'
    ];

    foreach ($allowed as $f) {
        if (isset($payload[$f])) {
            $fields[] = "`$f` = :$f";
            $params[":$f"] = $payload[$f];
        }
    }

    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'No fields provided for update']);
        exit;
    }

    if ($hasDb && $pdo) {
        $params[':id'] = $id;
        $sql = "UPDATE `website_page_tracker` SET " . implode(', ', $fields) . " WHERE `id` = :id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
    } else {
        $records = loadBackupJson();
        foreach ($records as &$rec) {
            if ($rec['id'] == $id) {
                foreach ($allowed as $f) {
                    if (isset($payload[$f])) {
                        $rec[$f] = $payload[$f];
                    }
                }
                $rec['updated_at'] = date('Y-m-d H:i:s');
                break;
            }
        }
        saveBackupJson($records);
    }

    echo json_encode(['status' => 'success', 'message' => "Page ID #$id updated successfully"]);
    exit;
}
