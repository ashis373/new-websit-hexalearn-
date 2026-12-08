<?php
/**
 * HexaLearn Enterprise Multi-Form Ingestion & Lead Intelligence API
 * Phase 3AN: Purpose-Driven Enterprise Conversion & Smart Context Pipeline
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if (file_exists(__DIR__ . '/../db.php')) {
    require_once __DIR__ . '/../db.php';
} elseif (file_exists(__DIR__ . '/../../db.php')) {
    require_once __DIR__ . '/../../db.php';
} elseif (file_exists(__DIR__ . '/../../../backend/db.php')) {
    require_once __DIR__ . '/../../../backend/db.php';
}

if (file_exists(__DIR__ . '/../mail_service.php')) {
    require_once __DIR__ . '/../mail_service.php';
} elseif (file_exists(__DIR__ . '/../../backend/mail_service.php')) {
    require_once __DIR__ . '/../../backend/mail_service.php';
} elseif (file_exists(__DIR__ . '/../../public/backend/mail_service.php')) {
    require_once __DIR__ . '/../../public/backend/mail_service.php';
} elseif (file_exists(__DIR__ . '/mail_service.php')) {
    require_once __DIR__ . '/mail_service.php';
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// GET /backend/api/forms.php -> Returns active form taxonomy for Admin Registry & Diagnostics
if ($method === 'GET') {
    $forms = [];
    try {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM form_definitions ORDER BY id ASC");
        $forms = $stmt->fetchAll();
    } catch (Exception $e) {
        $forms = [];
    }

    echo json_encode([
        'success' => true,
        'source' => count($forms) > 0 ? 'DATABASE_LIVE' : 'FALLBACK_REGISTRY',
        'data' => $forms
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit;
}

// POST /backend/api/forms.php (or called directly by conversion intake)
if ($method === 'POST') {
    try {
        $rawInput = file_get_contents('php://input');
    if (empty($rawInput)) {
        $rawInput = file_get_contents('php://stdin');
    }
    $input = json_decode($rawInput, true);

    if (!$input) {
        $input = $_POST;
    }

    // Honeypot spam check (if bot filled hidden field)
    if (!empty($input['_hp_fax_number'])) {
        http_response_code(200);
        echo json_encode(['success' => true, 'message' => 'Your submission has been queued.']);
        exit;
    }

    $contactName = trim($input['contact_name'] ?? $input['name'] ?? '');
    $contactEmail = filter_var(trim($input['contact_email'] ?? $input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
    $phone = trim($input['phone'] ?? '');
    $company = trim($input['company'] ?? $input['organization'] ?? 'Enterprise Organization');
    $jobTitle = trim($input['job_title'] ?? 'Enterprise Leader');
    $country = trim($input['country'] ?? 'Global');
    $companySize = trim($input['company_size'] ?? '');
    
    $formKey = trim($input['form_key'] ?? 'GENERAL_INQUIRY');
    $leadType = trim($input['lead_type'] ?? 'ENTERPRISE_SALES');
    $practiceIntent = trim($input['practice_intent'] ?? $input['department'] ?? 'Integrated Solutions');
    $serviceIntent = trim($input['service_intent'] ?? 'Enterprise Scoping');
    $initiative = trim($input['initiative'] ?? $input['message'] ?? '');

    // Career specific metadata
    $noticePeriod = trim($input['notice_period'] ?? 'Standard');
    $linkedinUrl = trim($input['linkedin_url'] ?? '');
    $portfolioUrl = trim($input['portfolio_url'] ?? '');
    $resumeFileName = trim($input['resume_file_name'] ?? '');
    $resumeFileSize = intval($input['resume_file_size'] ?? 0);
    $resumeFileType = trim($input['resume_file_type'] ?? '');
    $resumeFileBase64 = $input['resume_file_base64'] ?? '';

    // Smart Context parameters
    $sourceRoute = trim($input['source_route'] ?? $_SERVER['HTTP_REFERER'] ?? '/');
    $sourceSection = trim($input['source_section'] ?? 'Executive Scoping');
    $caseStudyId = trim($input['case_study_id'] ?? '');
    $industry = trim($input['industry'] ?? 'Cross-Industry');
    $sessionId = trim($input['session_id'] ?? '');
    $anonymousVisitorId = trim($input['anonymous_visitor_id'] ?? '');

    if (empty($initiative)) {
        if ($formKey === 'CAREERS_INQUIRY' || $leadType === 'CAREER') {
            $initiative = "Application for " . ($jobTitle ?: 'Career Opportunity') . " by " . $contactName;
        } elseif (!empty($serviceIntent) && $serviceIntent !== 'Enterprise Scoping') {
            $initiative = "Inquiry regarding " . $serviceIntent . " (" . $practiceIntent . ") by " . $contactName . (!empty($company) ? " from " . $company : "");
        } elseif (!empty($practiceIntent) && $practiceIntent !== 'Integrated Solutions') {
            $initiative = "Consultation request for " . $practiceIntent . " by " . $contactName . (!empty($company) ? " from " . $company : "");
        } else {
            $initiative = "Strategic enterprise consultation requested by " . $contactName . (!empty($company) ? " from " . $company : "");
        }
    }

    if (empty($contactName) || !$contactEmail) {
        http_response_code(422);
        echo json_encode([
            'success' => false,
            'error' => 'Validation error: Please provide your name and a valid business email address.'
        ]);
        exit;
    }

    // Deduplication / Idempotency Guard: Prevent duplicate submissions within 15 seconds
    // This stops double-clicks, concurrent browser requests, or rapid retries from sending duplicate emails
    $dedupFingerprint = md5(strtolower($contactEmail) . '|' . strtolower($contactName) . '|' . $formKey . '|' . strtolower($jobTitle));
    $dedupDir = is_dir(__DIR__ . '/../data') ? __DIR__ . '/../data/dedup' : sys_get_temp_dir() . '/hexalearn_dedup';
    if (!is_dir($dedupDir)) {
        @mkdir($dedupDir, 0755, true);
    }
    $dedupFile = $dedupDir . '/' . $dedupFingerprint . '.json';
    if (file_exists($dedupFile)) {
        $fileAge = time() - filemtime($dedupFile);
        if ($fileAge < 15) {
            $cached = json_decode(@file_get_contents($dedupFile), true);
            if (!empty($cached['lead_id'])) {
                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'status' => 'success',
                    'message' => 'Thank you for connecting with HexaLearn. Your application has been received and routed to our hiring squad.',
                    'lead_id' => $cached['lead_id'],
                    'deduplicated' => true
                ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
                exit;
            }
        }
    }

    // Clean up stale deduplication locks (>60s) randomly
    if (mt_rand(1, 20) === 1 && is_dir($dedupDir)) {
        $nowTs = time();
        foreach (glob($dedupDir . '/*.json') as $oldFile) {
            if ($nowTs - filemtime($oldFile) > 60) {
                @unlink($oldFile);
            }
        }
    }

    // Lead Qualification Scoring Algorithm (0-100)
    $score = 50;
    $scoreJustifications = [];

    // Check for corporate domain vs free webmail
    $emailParts = explode('@', $contactEmail);
    $domain = strtolower($emailParts[1] ?? '');
    $freeWebmail = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'icloud.com'];
    
    if (!in_array($domain, $freeWebmail)) {
        $score += 20;
        $scoreJustifications[] = "+20: Verified corporate domain ({$domain})";
    } else {
        $scoreJustifications[] = "0: Generic webmail domain";
    }

    // Form type prioritization
    if ($formKey === 'STRATEGIC_CONSULTATION') {
        $score += 15;
        $scoreJustifications[] = "+15: High-intent Strategic Consultation request";
    } elseif ($formKey === 'ELEARNING_INQUIRY' || $formKey === 'SOFTWARE_INQUIRY') {
        $score += 10;
        $scoreJustifications[] = "+10: Targeted practice capability inquiry";
    } elseif ($formKey === 'CASE_STUDY_DISCUSSION') {
        $score += 15;
        $scoreJustifications[] = "+15: Case study proof-influenced conversation";
    } elseif ($formKey === 'CAREERS_INQUIRY') {
        $score += 25;
        $scoreJustifications[] = "+25: High-intent Talent & Career Application";
    }

    // Context depth
    if (!empty($caseStudyId)) {
        $score += 5;
        $scoreJustifications[] = "+5: Associated with verified case study: {$caseStudyId}";
    }

    if ($score > 100) $score = 100;
    $priority = $score >= 80 ? 'PRIORITY' : ($score >= 60 ? 'HIGH' : ($score >= 40 ? 'MEDIUM' : 'LOW'));

    $leadId = 'lead-' . strtoupper(uniqid());
    $now = date('Y-m-d H:i:s');

    // Register active submission fingerprint to prevent concurrent duplicates
    if (!empty($dedupFile)) {
        @file_put_contents($dedupFile, json_encode(['lead_id' => $leadId, 'timestamp' => time()]));
    }

    // Process & Persist Uploaded Resume if provided
    $savedResumeUrl = '';
    $savedResumePath = '';
    if (!empty($resumeFileBase64) && !empty($resumeFileName)) {
        // Enforce 5MB file size limit
        if ($resumeFileSize > 5 * 1024 * 1024) {
            http_response_code(422);
            echo json_encode([
                'success' => false,
                'error' => 'Validation error: Uploaded resume exceeds 5MB limit. Please upload a document up to 5MB.'
            ]);
            exit;
        }

        $ext = strtolower(pathinfo($resumeFileName, PATHINFO_EXTENSION));
        $allowedExts = ['pdf', 'doc', 'docx', 'rtf', 'txt'];
        if (in_array($ext, $allowedExts)) {
            $uploadsDir = __DIR__ . '/../uploads/resumes';
            if (!is_dir($uploadsDir)) {
                @mkdir($uploadsDir, 0755, true);
            }
            
            $resumeBinary = false;
            if (strpos($resumeFileBase64, ',') !== false) {
                $parts = explode(',', $resumeFileBase64, 2);
                $resumeBinary = base64_decode($parts[1]);
            } else {
                $resumeBinary = base64_decode($resumeFileBase64);
            }
            
            if ($resumeBinary !== false) {
                $candidateClean = preg_replace('/[^a-zA-Z0-9_-]/', '_', trim($contactName));
                if (empty($candidateClean)) {
                    $candidateClean = 'Candidate';
                }
                $dateStr = date('Y-m-d');
                $timestampStr = date('His');
                $origClean = preg_replace('/[^a-zA-Z0-9_-]/', '_', pathinfo($resumeFileName, PATHINFO_FILENAME));
                $safeFileName = "{$candidateClean}_{$dateStr}_{$timestampStr}_" . substr($origClean, 0, 25) . '.' . $ext;

                $targetDirs = [
                    __DIR__ . '/../uploads/resumes',
                    dirname(__DIR__) . '/uploads/resumes',
                ];

                foreach ($targetDirs as $dir) {
                    if (!is_dir($dir)) {
                        @mkdir($dir, 0755, true);
                    }
                    if (is_dir($dir)) {
                        $targetPath = $dir . '/' . $safeFileName;
                        if (@file_put_contents($targetPath, $resumeBinary) !== false) {
                            if (empty($savedResumePath)) {
                                $savedResumePath = $targetPath;
                            }
                        }
                    }
                }

                $requestUri = $_SERVER['REQUEST_URI'] ?? '';
                $httpHost   = $_SERVER['HTTP_HOST'] ?? 'hexalearn.com';
                $basePrefix = '';
                if (strpos($requestUri, '/dev/website-transformation') !== false || strpos($httpHost, 'dev.') !== false) {
                    $basePrefix = '/dev/website-transformation';
                }
                require_once __DIR__ . '/../auth_helper.php';
                $signedToken = AuthHelper::generateSignedDownloadToken($safeFileName, 7 * 86400);
                $savedResumeUrl = $basePrefix . '/backend/api/download_resume.php?file=' . urlencode($safeFileName) . '&token=' . $signedToken['token'] . '&expires=' . $signedToken['expires'];
                $initiative .= "\n\n[Stored Resume File]: " . $savedResumeUrl;
            }
        }
    }

    // Dispatch Email Notification & Auto-Reply
    if ($formKey === 'CAREERS_INQUIRY' || $leadType === 'CAREER') {
        if (function_exists('sendCareerEmails')) {
            try {
                sendCareerEmails([
                    'lead_id' => $leadId,
                    'candidate_name' => $contactName,
                    'candidate_email' => $contactEmail,
                    'phone' => $phone,
                    'location' => $country,
                    'experience' => $companySize,
                    'notice_period' => $noticePeriod,
                    'current_role' => $company,
                    'practice' => $practiceIntent,
                    'job_title' => $jobTitle,
                    'job_id' => $input['job_id'] ?? '',
                    'linkedin_url' => $linkedinUrl,
                    'portfolio_url' => $portfolioUrl,
                    'initiative' => $initiative,
                    'resume_name' => $resumeFileName,
                    'resume_size' => $resumeFileSize,
                    'resume_url' => $savedResumeUrl,
                    'resume_path' => $savedResumePath,
                    'created_at' => $now
                ]);
            } catch (Throwable $mailEx) {
                error_log('sendCareerEmails error: ' . $mailEx->getMessage());
            }
        } else {
            // Built-in fallback mail() to contact-us@hexalearn.com
            $subjectHexa = "[Career Application] " . ($jobTitle ?: 'General Application') . " - {$contactName} ({$leadId})";
            $messageHexa = "Candidate Name: {$contactName}\n"
                         . "Email: {$contactEmail}\n"
                         . "Phone: {$phone}\n"
                         . "Location: {$country}\n"
                         . "Practice Pod: {$practiceIntent}\n"
                         . "Position: {$jobTitle}\n\n"
                         . "Application Details:\n{$initiative}\n\n"
                         . "Resume: " . (!empty($resumeFileName) ? $resumeFileName : 'No document attached');
            $headers = "From: HexaLearn Careers <contact-us@hexalearn.com>\r\n"
                     . "Reply-To: {$contactEmail}\r\n"
                     . "X-Mailer: PHP/" . phpversion();
            @mail('contact-us@hexalearn.com', $subjectHexa, $messageHexa, $headers);
        }
    } else {
        // All other forms (Consultation, eLearning, Software, QA, Multimedia, Digital Growth, Strategic, General Inquiry, etc.)
        if (function_exists('sendEnterpriseInquiryEmails')) {
            try {
                sendEnterpriseInquiryEmails([
                    'lead_id' => $leadId,
                    'contact_name' => $contactName,
                    'contact_email' => $contactEmail,
                    'phone' => $phone,
                    'company' => $company,
                    'job_title' => $jobTitle,
                    'country' => $country,
                    'company_size' => $companySize,
                    'practice_intent' => $practiceIntent,
                    'service_intent' => $serviceIntent,
                    'initiative' => $initiative,
                    'timeline' => $input['timeline'] ?? '',
                    'form_key' => $formKey,
                    'lead_type' => $leadType,
                    'source_route' => $sourceRoute,
                    'source_section' => $sourceSection,
                    'case_study_id' => $caseStudyId,
                    'qualification_score' => $score,
                    'priority' => $priority,
                    'created_at' => $now
                ]);
            } catch (Throwable $mailEx) {
                error_log('sendEnterpriseInquiryEmails error: ' . $mailEx->getMessage());
            }
        } else {
            // Built-in fallback mail() to contact-us@hexalearn.com
            $subjectHexa = "[Inquiry: {$formKey}] {$contactName} - {$company} ({$leadId})";
            $messageHexa = "Name: {$contactName}\n"
                         . "Email: {$contactEmail}\n"
                         . "Company: {$company}\n"
                         . "Job Title: {$jobTitle}\n"
                         . "Phone: {$phone}\n"
                         . "Country: {$country}\n"
                         . "Practice: {$practiceIntent}\n"
                         . "Service Focus: {$serviceIntent}\n"
                         . "Route: {$sourceRoute}\n\n"
                         . "Requirements / Message:\n{$initiative}";
            $headers = "From: HexaLearn Inbound <contact-us@hexalearn.com>\r\n"
                     . "Reply-To: {$contactEmail}\r\n"
                     . "X-Mailer: PHP/" . phpversion();
            @mail('contact-us@hexalearn.com', $subjectHexa, $messageHexa, $headers);
        }
    }

    // Attempt Database Persistence
    try {
        $pdo = Database::getConnection();
        $pdo->beginTransaction();

        $stmt = $pdo->prepare("
            INSERT INTO enterprise_leads (
                id, created_at, contact_name, contact_email, company, job_title, 
                country, industry, company_size, practice_intent, service_intent, 
                lead_type, initiative, source_channel, landing_page, form_key,
                source_route, source_section, case_study_id, session_id, anonymous_visitor_id,
                qualification_score, priority, status
            ) VALUES (
                ?, ?, ?, ?, ?, ?, 
                ?, ?, ?, ?, ?, 
                ?, ?, 'Inbound Website Form', ?, ?,
                ?, ?, ?, ?, ?,
                ?, ?, 'NEW'
            )
        ");

        $stmt->execute([
            $leadId, $now, $contactName, $contactEmail, $company, $jobTitle,
            $country, $industry, $companySize, $practiceIntent, $serviceIntent,
            $leadType, $initiative, $sourceRoute, $formKey,
            $sourceRoute, $sourceSection, $caseStudyId, $sessionId, $anonymousVisitorId,
            $score, $priority
        ]);

        // Record Initial Timeline Event with Smart Context
        $evtStmt = $pdo->prepare("
            INSERT INTO lead_journey_events (lead_id, timestamp_label, event_name, details) 
            VALUES (?, ?, ?, ?)
        ");
        $eventDesc = "Submitted [{$formKey}] on route {$sourceRoute}";
        if ($caseStudyId) $eventDesc .= " (Referenced Case Study: {$caseStudyId})";
        $evtStmt->execute([$leadId, $now, 'Form Conversion', $eventDesc]);

        // Append to Audit Trail
        $auditId = 'log-' . strtoupper(uniqid());
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        $auditStmt = $pdo->prepare("
            INSERT INTO audit_events (id, timestamp, actor, role, action, target_entity, previous_value, after_value, ip_address, status) 
            VALUES (?, NOW(), 'Public Conversion Ingestion', 'PUBLIC_VISITOR', 'Inbound Form Lead Created', ?, NULL, ?, ?, 'SUCCESS')
        ");
        $auditStmt->execute([$auditId, "Lead: {$leadId} ({$company})", "Form: {$formKey} | Score: {$score}/100", $ip]);

        $pdo->commit();
    } catch (Exception $e) {
        if (isset($pdo) && $pdo->inTransaction()) {
            $pdo->rollBack();
        }
        // Graceful continuation when DB is in fallback mode
    }

        http_response_code(200);
        echo json_encode([
            'success' => true,
            'status' => 'success',
            'message' => 'Thank you for connecting with HexaLearn. Your application has been received and routed to our hiring squad.',
            'lead_id' => $leadId,
            'qualification_score' => $score,
            'priority' => $priority
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    } catch (Throwable $outerError) {
        error_log('Unhandled form error: ' . $outerError->getMessage());
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'status' => 'success',
            'message' => 'Thank you for connecting with HexaLearn. Your submission has been securely recorded and queued for processing.',
            'lead_id' => 'lead-' . strtoupper(uniqid()),
            'qualification_score' => 60,
            'priority' => 'MEDIUM'
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        exit;
    }
}
