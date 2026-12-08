<?php
/**
 * HexaLearn Enterprise Mail Service
 * Powered by PHPMailer & Zoho SMTP Gateway
 */

// Load PHPMailer classes
$phpMailerDir = __DIR__ . '/php-mail';
if (!file_exists($phpMailerDir . '/PHPMailer.php')) {
    $phpMailerDir = __DIR__ . '/../../backend/php-mail';
}

require_once $phpMailerDir . '/Exception.php';
require_once $phpMailerDir . '/PHPMailer.php';
require_once $phpMailerDir . '/SMTP.php';

if (file_exists(__DIR__ . '/auth_helper.php')) {
    require_once __DIR__ . '/auth_helper.php';
} elseif (file_exists(__DIR__ . '/../../backend/auth_helper.php')) {
    require_once __DIR__ . '/../../backend/auth_helper.php';
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

/**
 * Instantiate and configure a fresh PHPMailer instance with Zoho SMTP
 */
function getHexaMailer(): PHPMailer {
    $configPath = __DIR__ . '/config/mail.php';
    if (!file_exists($configPath)) {
        $configPath = __DIR__ . '/../../backend/config/mail.php';
    }
    
    $config = file_exists($configPath) ? require $configPath : [
        'host'       => 'smtp.zoho.com',
        'port'       => 465,
        'secure'     => 'ssl',
        'username'   => 'contact-us@hexalearn.com',
        'password'   => 'XplTdnq@m12x',
        'from_email' => 'contact-us@hexalearn.com',
        'from_name'  => 'HexaLearn'
    ];

    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = $config['host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['username'];
    $mail->Password   = $config['password'];
    $mail->SMTPSecure = ($config['secure'] === 'ssl' || $config['port'] == 465) 
        ? PHPMailer::ENCRYPTION_SMTPS 
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = $config['port'];
    $mail->CharSet    = 'UTF-8';
    $mail->Timeout    = 20;

    $mail->setFrom($config['from_email'], $config['from_name']);
    return $mail;
}

/**
 * Dispatch Career Application Emails
 * 1. Alert to HexaLearn Hiring Team (with attached resume if uploaded)
 * 2. Auto-reply confirmation to the Candidate
 */
function sendCareerEmails(array $data): array {
    $results = [
        'internal_notice' => false,
        'candidate_confirmation' => false,
        'errors' => []
    ];

    $leadId         = $data['lead_id'];
    $candidateName  = htmlspecialchars($data['candidate_name'], ENT_QUOTES, 'UTF-8');
    $candidateEmail = $data['candidate_email'];
    $phone          = htmlspecialchars($data['phone'] ?? 'N/A', ENT_QUOTES, 'UTF-8');
    $location       = htmlspecialchars($data['location'] ?? 'N/A', ENT_QUOTES, 'UTF-8');
    $experience     = htmlspecialchars($data['experience'] ?? 'N/A', ENT_QUOTES, 'UTF-8');
    $noticePeriod   = htmlspecialchars($data['notice_period'] ?? 'Standard', ENT_QUOTES, 'UTF-8');
    $currentRole    = htmlspecialchars($data['current_role'] ?? 'Candidate', ENT_QUOTES, 'UTF-8');
    $practice       = htmlspecialchars($data['practice'] ?? 'Enterprise Solutions', ENT_QUOTES, 'UTF-8');
    $jobTitle       = htmlspecialchars($data['job_title'] ?? 'Career Opportunity', ENT_QUOTES, 'UTF-8');
    $jobId          = htmlspecialchars($data['job_id'] ?? '', ENT_QUOTES, 'UTF-8');
    $linkedinUrl    = filter_var($data['linkedin_url'] ?? '', FILTER_VALIDATE_URL);
    $portfolioUrl   = filter_var($data['portfolio_url'] ?? '', FILTER_VALIDATE_URL);
    $initiativeRaw  = $data['initiative'] ?? '';
    $initiative     = nl2br(htmlspecialchars($initiativeRaw, ENT_QUOTES, 'UTF-8'));
    $resumeName     = htmlspecialchars($data['resume_name'] ?? '', ENT_QUOTES, 'UTF-8');
    $resumeUrl      = $data['resume_url'] ?? '';
    $resumePath     = $data['resume_path'] ?? '';
    $createdAt      = $data['created_at'] ?? date('Y-m-d H:i:s');

    // -------------------------------------------------------------
    // 1. Internal Hiring Team Notification Email
    // -------------------------------------------------------------
    $subjectHexa = "[Career Application] {$jobTitle} - {$candidateName} ({$leadId})";
    
    // Determine base URL dynamically for staging, localhost, and live production
    $httpHost   = $_SERVER['HTTP_HOST'] ?? 'hexalearn.com';
    $protocol   = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https://' : 'http://';
    $requestUri = $_SERVER['REQUEST_URI'] ?? '';
    
    // Subdirectory detection
    $baseSubdir = '';
    if (strpos($requestUri, '/dev/website-transformation') !== false || strpos($httpHost, 'dev.') !== false) {
        $baseSubdir = '/dev/website-transformation';
    } elseif (strpos($httpHost, 'localhost') !== false && strpos($requestUri, '/NEW%20WEBSITE%20REDESGIN') !== false) {
        $baseSubdir = '/NEW%20WEBSITE%20REDESGIN';
    }
    
    $siteOrigin = ($httpHost === 'localhost' || strpos($httpHost, '127.0.0.1') !== false)
        ? ($protocol . $httpHost)
        : 'https://hexalearn.com';
    
    $fullBaseUrl = $siteOrigin . $baseSubdir;
    
    $safeFileParam = !empty($resumePath) ? basename($resumePath) : (!empty($resumeUrl) ? basename($resumeUrl) : '');
    
    // Generate valid signed download link (30 days validity) so hiring squad can view immediately without login
    if (!empty($safeFileParam) && class_exists('AuthHelper')) {
        $signedToken = AuthHelper::generateSignedDownloadToken($safeFileParam, 30 * 86400);
        $downloadScriptUrl = $fullBaseUrl . '/backend/api/download_resume.php?file=' . urlencode($safeFileParam) . '&token=' . $signedToken['token'] . '&expires=' . $signedToken['expires'];
    } else {
        $downloadScriptUrl = !empty($resumeUrl) && strpos($resumeUrl, 'token=') !== false
            ? (strpos($resumeUrl, 'http') === 0 ? $resumeUrl : $siteOrigin . $resumeUrl)
            : $fullBaseUrl . '/backend/api/download_resume.php?file=' . urlencode($safeFileParam);
    }
    $directFileUrl = $downloadScriptUrl;
    
    $resumeRow = !empty($resumeName) ? "
        <tr>
            <td style=\"padding: 12px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0; width: 30%;\">Uploaded Resume</td>
            <td style=\"padding: 12px 14px; border: 1px solid #e2e8f0;\">
                <div style=\"margin-bottom: 8px;\">
                    <span style=\"font-weight: 700; color: #000c22; font-size: 14px;\">{$safeFileParam}</span>
                    <span style=\"color: #16a34a; font-weight: 600; font-size: 12px; margin-left: 8px;\">✓ Attached to email</span>
                </div>
                <div style=\"margin-top: 6px;\">
                    <a href=\"{$downloadScriptUrl}\" style=\"display: inline-block; padding: 7px 16px; background-color: #004593; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 700; font-size: 12.5px;\">📥 Download Resume</a>
                    <a href=\"{$directFileUrl}\" style=\"display: inline-block; margin-left: 10px; color: #004593; font-size: 12px; text-decoration: underline;\">Direct File URL</a>
                </div>
            </td>
        </tr>" : "
        <tr>
            <td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0; width: 30%;\">Uploaded Resume</td>
            <td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; color: #64748b;\">No document file attached (Candidate profile/links provided)</td>
        </tr>";

    $htmlHexa = "
    <!DOCTYPE html>
    <html>
    <head><meta charset=\"UTF-8\"><title>{$subjectHexa}</title></head>
    <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; padding: 24px; color: #000c22; margin: 0;\">
        <div style=\"max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #cbd5e1;\">
            <div style=\"background: #000c22; padding: 24px 30px; border-bottom: 3.5px solid #67C84A;\">
                <h2 style=\"margin: 0; color: #ffffff; font-size: 22px; font-weight: 800; letter-spacing: -0.01em;\">HexaLearn Talent Acquisition</h2>
                <p style=\"margin: 6px 0 0; color: #00D2D4; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em;\">New Candidate Application Alert</p>
            </div>
            <div style=\"padding: 26px 30px;\">
                <p style=\"font-size: 14.5px; color: #334155; margin-top: 0; line-height: 1.5;\">A candidate has submitted an application through the HexaLearn Careers portal.</p>
                
                <table style=\"width: 100%; border-collapse: collapse; font-size: 13.5px; margin: 20px 0;\">
                    <tr><td style=\"width: 30%; padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Candidate Name</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; font-weight: 700; color: #000c22;\">{$candidateName}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Email Address</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\"><a href=\"mailto:{$candidateEmail}\" style=\"color: #004593; font-weight: 600;\">{$candidateEmail}</a></td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Phone Number</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$phone}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Current Location</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$location}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Experience</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$experience}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Notice Period</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$noticePeriod}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Current Role / Co</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$currentRole}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Applied Position</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; font-weight: 700; color: #004593;\">{$jobTitle} " . (!empty($jobId) ? "({$jobId})" : "") . "</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Practice Pod</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$practice}</td></tr>
                    " . (!empty($linkedinUrl) ? "<tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">LinkedIn / Portfolio</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\"><a href=\"{$linkedinUrl}\" target=\"_blank\" style=\"color: #004593; font-weight: 600;\">{$linkedinUrl}</a></td></tr>" : "") . "
                    " . (!empty($portfolioUrl) ? "<tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Portfolio / GitHub</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\"><a href=\"{$portfolioUrl}\" target=\"_blank\" style=\"color: #004593; font-weight: 600;\">{$portfolioUrl}</a></td></tr>" : "") . "
                    {$resumeRow}
                </table>

                <div style=\"background: #f8fafc; border-left: 4px solid #004593; padding: 16px 18px; margin: 20px 0; border-radius: 4px;\">
                    <strong style=\"font-size: 13px; color: #000c22; text-transform: uppercase; letter-spacing: 0.05em;\">Candidate Pitch & Background:</strong>
                    <div style=\"font-size: 13.5px; color: #334155; margin-top: 10px; line-height: 1.6;\">{$initiative}</div>
                </div>

                <div style=\"font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 16px; margin-top: 22px;\">
                    Application Reference: <strong style=\"color: #000c22;\">{$leadId}</strong> · Submitted: {$createdAt}
                </div>
            </div>
        </div>
    </body>
    </html>
    ";

    try {
        $mailHexa = getHexaMailer();
        $mailHexa->addAddress('contact-us@hexalearn.com', 'HexaLearn Inbound Hiring');
        $mailHexa->addReplyTo($candidateEmail, $candidateName);
        $mailHexa->Subject = $subjectHexa;
        $mailHexa->msgHTML($htmlHexa);

        // Attach Resume document if available
        if (!empty($resumePath) && file_exists($resumePath)) {
            $mailHexa->addAttachment($resumePath, $resumeName);
        }

        $mailHexa->send();
        $results['internal_notice'] = true;
    } catch (Exception $e) {
        $results['errors'][] = 'Internal notice error: ' . $e->getMessage();
        // Fallback to PHP mail()
        $headersFallback = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: HexaLearn Careers <contact-us@hexalearn.com>\r\nReply-To: {$candidateName} <{$candidateEmail}>\r\n";
        @mail('contact-us@hexalearn.com', $subjectHexa, $htmlHexa, $headersFallback);
    }

    // -------------------------------------------------------------
    // 2. Candidate Confirmation Auto-Reply Email
    // -------------------------------------------------------------
    $candidateEmailLower = strtolower(trim($candidateEmail));
    $adminEmailLower     = 'contact-us@hexalearn.com';

    // Prevent duplicate emails when testing: If the applicant email is contact-us@hexalearn.com,
    // do not dispatch the candidate auto-reply to avoid duplicate emails in the admin inbox.
    if ($candidateEmailLower !== $adminEmailLower && filter_var($candidateEmail, FILTER_VALIDATE_EMAIL)) {
        $subjectApplicant = "Application Received: {$jobTitle} at HexaLearn [Ref: {$leadId}]";

        $htmlApplicant = "
        <!DOCTYPE html>
        <html>
        <head><meta charset=\"UTF-8\"><title>{$subjectApplicant}</title></head>
        <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 24px; color: #000c22; margin: 0;\">
            <div style=\"max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 18, 56, 0.06); border: 1px solid #e2e8f0;\">
                <div style=\"background: #000c22; padding: 26px 32px; border-bottom: 3.5px solid #67C84A;\">
                    <h1 style=\"margin: 0; color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: -0.01em;\">HexaLearn</h1>
                    <p style=\"margin: 6px 0 0; color: #00D2D4; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;\">People & Talent Acquisition</p>
                </div>
                
                <div style=\"padding: 28px 32px;\">
                    <p style=\"font-size: 15px; color: #000c22; margin-top: 0; font-weight: 600;\">Dear {$candidateName},</p>
                    <p style=\"font-size: 14px; color: #334155; line-height: 1.6;\">Thank you for your interest in joining HexaLearn. We have successfully received your application for the <strong>{$jobTitle}</strong> position.</p>
                    
                    <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px 22px; margin: 20px 0;\">
                        <div style=\"font-size: 11px; font-weight: 800; color: #004593; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 12px;\">Application Summary</div>
                        <div style=\"font-size: 13.5px; color: #334155; margin-bottom: 7px;\"><strong>Application Reference:</strong> <span style=\"color: #000c22; font-weight: 700;\">{$leadId}</span></div>
                        <div style=\"font-size: 13.5px; color: #334155; margin-bottom: 7px;\"><strong>Role Applied:</strong> {$jobTitle}</div>
                        <div style=\"font-size: 13.5px; color: #334155; margin-bottom: 7px;\"><strong>Practice Discipline:</strong> {$practice}</div>
                        <div style=\"font-size: 13.5px; color: #334155;\"><strong>Resume Document:</strong> " . (!empty($resumeName) ? "{$resumeName}" : "Profile recorded") . "</div>
                    </div>

                    <h3 style=\"font-size: 14px; font-weight: 800; color: #000c22; margin: 24px 0 10px; text-transform: uppercase; letter-spacing: 0.04em;\">What Happens Next:</h3>
                    <ol style=\"font-size: 13.5px; color: #334155; line-height: 1.7; padding-left: 20px; margin: 0 0 20px;\">
                        <li style=\"margin-bottom: 6px;\"><strong>Squad Review:</strong> Our practice directors and recruitment squad will review your experience and portfolio against our current enterprise roadmap within <strong>2 business days</strong>.</li>
                        <li style=\"margin-bottom: 6px;\"><strong>Talent Discovery Call:</strong> If there is a strong alignment, our talent team will reach out to schedule an initial 20–30 minute exploratory conversation.</li>
                        <li><strong>Technical & Craft Discussion:</strong> An interactive session with our technical and practice leads to dive deep into project craft and ownership.</li>
                    </ol>

                    <p style=\"font-size: 13.5px; color: #334155; line-height: 1.6;\">
                        At HexaLearn, we cultivate an environment where ownership, craft mastery, and high-trust pods come together. We look forward to reviewing your background.
                    </p>

                    <div style=\"margin-top: 28px; padding-top: 18px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #64748b;\">
                        <p style=\"margin: 0;\">Warm regards,<br><strong style=\"color: #000c22;\">HexaLearn Talent & People Squad</strong><br>Email: <a href=\"mailto:contact-us@hexalearn.com\" style=\"color: #004593;\">contact-us@hexalearn.com</a> · Website: <a href=\"https://hexalearn.com\" style=\"color: #004593;\">hexalearn.com</a></p>
                    </div>
                </div>
                
                <div style=\"background: #f1f5f9; padding: 14px 32px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0;\">
                    HexaLearn Pvt. Ltd. · ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise Partner.
                </div>
            </div>
        </body>
        </html>
        ";

        try {
            $mailApp = getHexaMailer();
            $mailApp->addAddress($candidateEmail, $candidateName);
            $mailApp->addReplyTo('contact-us@hexalearn.com', 'HexaLearn Contact');
            $mailApp->Subject = $subjectApplicant;
            $mailApp->msgHTML($htmlApplicant);

            $mailApp->send();
            $results['candidate_confirmation'] = true;
        } catch (\Throwable $e) {
            $results['errors'][] = 'Candidate confirmation error: ' . $e->getMessage();
            // Fallback to PHP mail()
            $headersFallback = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: HexaLearn Careers <contact-us@hexalearn.com>\r\nReply-To: HexaLearn Contact <contact-us@hexalearn.com>\r\n";
            @mail($candidateEmail, $subjectApplicant, $htmlApplicant, $headersFallback);
        }
    } else {
        $results['candidate_confirmation'] = 'skipped_internal_or_test_address';
    }

    // -------------------------------------------------------------
    // 3. Persist Email Audit Log
    // -------------------------------------------------------------
    try {
        $emailDir = is_dir(__DIR__ . '/data') 
            ? __DIR__ . '/data/emails' 
            : __DIR__ . '/../../backend/data/emails';
        if (!is_dir($emailDir)) {
            @mkdir($emailDir, 0755, true);
        }
        $logRecord = [
            'lead_id' => $leadId,
            'timestamp' => $createdAt,
            'job_title' => $jobTitle,
            'candidate_name' => $candidateName,
            'candidate_email' => $candidateEmail,
            'resume_name' => $resumeName,
            'resume_url' => $resumeUrl,
            'smtp_status' => $results,
            'internal_notice_subject' => $subjectHexa,
            'applicant_confirmation_subject' => $subjectApplicant,
            'status' => 'DISPATCHED_ZOHO_SMTP'
        ];
        @file_put_contents($emailDir . "/{$leadId}.json", json_encode($logRecord, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
        @file_put_contents($emailDir . "/{$leadId}_careers_notice.html", $htmlHexa);
        @file_put_contents($emailDir . "/{$leadId}_applicant_confirmation.html", $htmlApplicant);
    } catch (Exception $e) {
        // Non-blocking
    }

    return $results;
}

/**
 * Dispatch Enterprise Consultation & Service Inquiry Emails
 * 1. Alert to HexaLearn Practice Directors & Solutions Team (contact-us@hexalearn.com)
 * 2. Auto-reply confirmation to the Client/Prospective Partner
 */
function sendEnterpriseInquiryEmails(array $data): array {
    $results = [
        'internal_notice' => false,
        'customer_confirmation' => false,
        'errors' => []
    ];

    $leadId         = $data['lead_id'];
    $contactName    = htmlspecialchars($data['contact_name'], ENT_QUOTES, 'UTF-8');
    $contactEmail   = $data['contact_email'];
    $phone          = htmlspecialchars($data['phone'] ?? 'N/A', ENT_QUOTES, 'UTF-8');
    $company        = htmlspecialchars($data['company'] ?? 'Enterprise Organization', ENT_QUOTES, 'UTF-8');
    $jobTitle       = htmlspecialchars($data['job_title'] ?? 'Enterprise Leader', ENT_QUOTES, 'UTF-8');
    $country        = htmlspecialchars($data['country'] ?? 'Global', ENT_QUOTES, 'UTF-8');
    $companySize    = htmlspecialchars($data['company_size'] ?? 'N/A', ENT_QUOTES, 'UTF-8');
    $practiceIntent = htmlspecialchars($data['practice_intent'] ?? 'Integrated Solutions', ENT_QUOTES, 'UTF-8');
    $serviceIntent  = htmlspecialchars($data['service_intent'] ?? 'General Scoping', ENT_QUOTES, 'UTF-8');
    $formKey        = htmlspecialchars($data['form_key'] ?? 'GENERAL_INQUIRY', ENT_QUOTES, 'UTF-8');
    $leadType       = htmlspecialchars($data['lead_type'] ?? 'ENTERPRISE_SALES', ENT_QUOTES, 'UTF-8');
    $sourceRoute    = htmlspecialchars($data['source_route'] ?? '/', ENT_QUOTES, 'UTF-8');
    $sourceSection  = htmlspecialchars($data['source_section'] ?? 'Direct CTA', ENT_QUOTES, 'UTF-8');
    $caseStudyId    = htmlspecialchars($data['case_study_id'] ?? '', ENT_QUOTES, 'UTF-8');
    $timeline       = htmlspecialchars($data['timeline'] ?? 'Flexible', ENT_QUOTES, 'UTF-8');
    $initiativeRaw  = $data['initiative'] ?? '';
    $initiative     = nl2br(htmlspecialchars($initiativeRaw, ENT_QUOTES, 'UTF-8'));
    $score          = intval($data['qualification_score'] ?? 60);
    $priority       = htmlspecialchars($data['priority'] ?? 'MEDIUM', ENT_QUOTES, 'UTF-8');
    $createdAt      = $data['created_at'] ?? date('Y-m-d H:i:s');

    $formTitles = [
        'GENERAL_INQUIRY' => 'General Enterprise Enquiry',
        'STRATEGIC_CONSULTATION' => 'Executive Strategic Consultation',
        'ELEARNING_INQUIRY' => 'eLearning & LXD Consultation',
        'SOFTWARE_INQUIRY' => 'Software Engineering Consultation',
        'QA_INQUIRY' => 'QA & Quality Engineering Consultation',
        'MULTIMEDIA_INQUIRY' => 'Multimedia & Creative Consultation',
        'DIGITAL_GROWTH_INQUIRY' => 'Digital Marketing & Growth Consultation',
        'SERVICE_SPECIFIC' => 'Practice Capability Consultation',
        'CASE_STUDY_DISCUSSION' => 'Case Study Discussion Inquiry',
        'PARTNERSHIP_INQUIRY' => 'Alliance & Partnership Inquiry',
    ];
    $displayFormTitle = $formTitles[$formKey] ?? str_replace('_', ' ', $formKey);

    // -------------------------------------------------------------
    // 1. Internal Team Notification Email (contact-us@hexalearn.com)
    // -------------------------------------------------------------
    $subjectHexa = "[Inquiry] {$displayFormTitle} - {$contactName} ({$company}) [{$leadId}]";

    $htmlHexa = "
    <!DOCTYPE html>
    <html>
    <head><meta charset=\"UTF-8\"><title>{$subjectHexa}</title></head>
    <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; padding: 24px; color: #000c22; margin: 0;\">
        <div style=\"max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #cbd5e1;\">
            <div style=\"background: #000c22; padding: 24px 30px; border-bottom: 3.5px solid #67C84A;\">
                <h2 style=\"margin: 0; color: #ffffff; font-size: 22px; font-weight: 800; letter-spacing: -0.01em;\">HexaLearn Client Solutions</h2>
                <p style=\"margin: 6px 0 0; color: #00D2D4; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em;\">New Inbound Client Consultation Lead</p>
            </div>
            <div style=\"padding: 26px 30px;\">
                <p style=\"font-size: 14.5px; color: #334155; margin-top: 0; line-height: 1.5;\">A new client inquiry has been submitted through the HexaLearn digital portal.</p>
                
                <table style=\"width: 100%; border-collapse: collapse; font-size: 13.5px; margin: 20px 0;\">
                    <tr><td style=\"width: 32%; padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Contact Name</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; font-weight: 700; color: #000c22;\">{$contactName}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Business Email</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\"><a href=\"mailto:{$contactEmail}\" style=\"color: #004593; font-weight: 600;\">{$contactEmail}</a></td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Company / Entity</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; font-weight: 600;\">{$company}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Role / Job Title</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$jobTitle}</td></tr>
                    " . ($phone !== 'N/A' && !empty($phone) ? "<tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Phone Number</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$phone}</td></tr>" : "") . "
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Country / Region</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$country}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Practice Discipline</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; font-weight: 700; color: #004593;\">{$practiceIntent}</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Service Intent / Focus</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; color: #008f91; font-weight: 600;\">{$serviceIntent}</td></tr>
                    " . ($timeline !== 'Flexible' && !empty($timeline) ? "<tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Target Timeline</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$timeline}</td></tr>" : "") . "
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Form Type</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\">{$displayFormTitle} ({$formKey})</td></tr>
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Source Route</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\"><code style=\"background: #e2e8f0; padding: 2px 6px; border-radius: 4px; font-size: 12px;\">{$sourceRoute}</code></td></tr>
                    " . (!empty($caseStudyId) ? "<tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Case Study Ref</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0; color: #b28900; font-weight: 700;\">{$caseStudyId}</td></tr>" : "") . "
                    <tr><td style=\"padding: 10px 14px; font-weight: bold; background: #f8fafc; border: 1px solid #e2e8f0;\">Lead Qualification</td><td style=\"padding: 10px 14px; border: 1px solid #e2e8f0;\"><span style=\"display: inline-block; padding: 3px 10px; border-radius: 999px; background: " . ($score >= 70 ? '#dcfce7; color: #15803d;' : '#fef9c3; color: #a16207;') . " font-weight: 700; font-size: 12px;\">{$priority} ({$score}/100)</span></td></tr>
                </table>

                <div style=\"background: #f8fafc; border-left: 4px solid #004593; padding: 16px 18px; margin: 20px 0; border-radius: 4px;\">
                    <strong style=\"font-size: 13px; color: #000c22; text-transform: uppercase; letter-spacing: 0.05em;\">Project Requirements & Context:</strong>
                    <div style=\"font-size: 13.5px; color: #334155; margin-top: 10px; line-height: 1.6;\">{$initiative}</div>
                </div>

                <div style=\"font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 16px; margin-top: 22px;\">
                    Lead Tracking Reference: <strong style=\"color: #000c22;\">{$leadId}</strong> · Ingested: {$createdAt}
                </div>
            </div>
        </div>
    </body>
    </html>
    ";

    try {
        $mailHexa = getHexaMailer();
        $mailHexa->addAddress('contact-us@hexalearn.com', 'HexaLearn Client Solutions');
        $mailHexa->addReplyTo($contactEmail, $contactName);
        $mailHexa->Subject = $subjectHexa;
        $mailHexa->msgHTML($htmlHexa);

        $mailHexa->send();
        $results['internal_notice'] = true;
    } catch (Exception $e) {
        $results['errors'][] = 'Internal notice error: ' . $e->getMessage();
        // Fallback to PHP mail()
        $headersFallback = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: HexaLearn Inbound <contact-us@hexalearn.com>\r\nReply-To: {$contactName} <{$contactEmail}>\r\n";
        @mail('contact-us@hexalearn.com', $subjectHexa, $htmlHexa, $headersFallback);
    }

    // -------------------------------------------------------------
    // 2. Customer Confirmation Auto-Reply Email
    // -------------------------------------------------------------
    $contactEmailLower = strtolower(trim($contactEmail));
    $adminEmailLower   = 'contact-us@hexalearn.com';

    // Prevent duplicate emails when testing: If the contact email is contact-us@hexalearn.com,
    // do not dispatch the customer auto-reply to avoid duplicate emails in the admin inbox.
    if ($contactEmailLower !== $adminEmailLower && filter_var($contactEmail, FILTER_VALIDATE_EMAIL)) {
        $subjectCustomer = "Consultation Inquiry Received: HexaLearn [Ref: {$leadId}]";

        $htmlCustomer = "
        <!DOCTYPE html>
        <html>
        <head><meta charset=\"UTF-8\"><title>{$subjectCustomer}</title></head>
        <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 24px; color: #000c22; margin: 0;\">
            <div style=\"max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 18, 56, 0.06); border: 1px solid #e2e8f0;\">
                <div style=\"background: #000c22; padding: 26px 32px; border-bottom: 3.5px solid #67C84A;\">
                    <h1 style=\"margin: 0; color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: -0.01em;\">HexaLearn</h1>
                    <p style=\"margin: 6px 0 0; color: #00D2D4; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;\">Enterprise Client Solutions</p>
                </div>
                
                <div style=\"padding: 28px 32px;\">
                    <p style=\"font-size: 15px; color: #000c22; margin-top: 0; font-weight: 600;\">Dear {$contactName},</p>
                    <p style=\"font-size: 14px; color: #334155; line-height: 1.6;\">Thank you for connecting with HexaLearn. We have received your consultation request regarding <strong>{$practiceIntent}</strong>.</p>
                    
                    <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px 22px; margin: 20px 0;\">
                        <div style=\"font-size: 11px; font-weight: 800; color: #004593; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 12px;\">Inquiry Summary</div>
                        <div style=\"font-size: 13.5px; color: #334155; margin-bottom: 7px;\"><strong>Reference Number:</strong> <span style=\"color: #000c22; font-weight: 700;\">{$leadId}</span></div>
                        <div style=\"font-size: 13.5px; color: #334155; margin-bottom: 7px;\"><strong>Practice Discipline:</strong> {$practiceIntent}</div>
                        <div style=\"font-size: 13.5px; color: #334155; margin-bottom: 7px;\"><strong>Service Scope:</strong> {$serviceIntent}</div>
                        <div style=\"font-size: 13.5px; color: #334155;\"><strong>Organization:</strong> {$company}</div>
                    </div>

                    <h3 style=\"font-size: 14px; font-weight: 800; color: #000c22; margin: 24px 0 10px; text-transform: uppercase; letter-spacing: 0.04em;\">What Happens Next:</h3>
                    <ol style=\"font-size: 13.5px; color: #334155; line-height: 1.7; padding-left: 20px; margin: 0 0 20px;\">
                        <li style=\"margin-bottom: 6px;\"><strong>Squad Assessment:</strong> Our practice directors and solution architects evaluate your requirements against our delivery frameworks within <strong>1 business day</strong>.</li>
                        <li style=\"margin-bottom: 6px;\"><strong>Discovery Session:</strong> A domain lead will connect with you to discuss technical feasibility, user experience goals, and project milestones.</li>
                        <li><strong>Strategic Roadmap & Scope:</strong> Delivery of a structured proposal outlining architecture, compliance standards, and timeline estimates.</li>
                    </ol>

                    <p style=\"font-size: 13.5px; color: #334155; line-height: 1.6;\">
                        Every client engagement at HexaLearn is backed by our ISO 9001:2015 & ISO/IEC 27001:2022 certified processes and WCAG, ADA, and 508 compliance governance.
                    </p>

                    <div style=\"margin-top: 28px; padding-top: 18px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #64748b;\">
                        <p style=\"margin: 0;\">Warm regards,<br><strong style=\"color: #000c22;\">HexaLearn Client Engagement Team</strong><br>Email: <a href=\"mailto:contact-us@hexalearn.com\" style=\"color: #004593;\">contact-us@hexalearn.com</a> · Website: <a href=\"https://hexalearn.com\" style=\"color: #004593;\">hexalearn.com</a></p>
                    </div>
                </div>
                
                <div style=\"background: #f1f5f9; padding: 14px 32px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0;\">
                    HexaLearn Pvt. Ltd. · ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise Partner.
                </div>
            </div>
        </body>
        </html>
        ";

        try {
            $mailCustomer = getHexaMailer();
            $mailCustomer->addAddress($contactEmail, $contactName);
            $mailCustomer->addReplyTo('contact-us@hexalearn.com', 'HexaLearn Contact');
            $mailCustomer->Subject = $subjectCustomer;
            $mailCustomer->msgHTML($htmlCustomer);

            $mailCustomer->send();
            $results['customer_confirmation'] = true;
        } catch (\Throwable $e) {
            $results['errors'][] = 'Customer confirmation error: ' . $e->getMessage();
            // Fallback to PHP mail()
            $headersFallback = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: HexaLearn Contact <contact-us@hexalearn.com>\r\nReply-To: HexaLearn Contact <contact-us@hexalearn.com>\r\n";
            @mail($contactEmail, $subjectCustomer, $htmlCustomer, $headersFallback);
        }
    } else {
        $results['customer_confirmation'] = 'skipped_internal_or_test_address';
    }

    // -------------------------------------------------------------
    // 3. Persist Email Audit Log
    // -------------------------------------------------------------
    try {
        $emailDir = is_dir(__DIR__ . '/data') 
            ? __DIR__ . '/data/emails' 
            : __DIR__ . '/../../backend/data/emails';
        if (!is_dir($emailDir)) {
            @mkdir($emailDir, 0755, true);
        }
        $logRecord = [
            'lead_id' => $leadId,
            'timestamp' => $createdAt,
            'form_key' => $formKey,
            'contact_name' => $contactName,
            'contact_email' => $contactEmail,
            'company' => $company,
            'practice_intent' => $practiceIntent,
            'service_intent' => $serviceIntent,
            'smtp_status' => $results,
            'internal_notice_subject' => $subjectHexa,
            'customer_confirmation_subject' => $subjectCustomer,
            'status' => 'DISPATCHED_ZOHO_SMTP'
        ];
        @file_put_contents($emailDir . "/{$leadId}.json", json_encode($logRecord, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
        @file_put_contents($emailDir . "/{$leadId}_inquiry_notice.html", $htmlHexa);
        @file_put_contents($emailDir . "/{$leadId}_customer_confirmation.html", $htmlCustomer);
    } catch (Exception $e) {
        // Non-blocking
    }

    return $results;
}
