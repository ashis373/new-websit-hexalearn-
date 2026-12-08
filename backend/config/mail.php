<?php
/**
 * HexaLearn Enterprise SMTP Email Configuration
 * Zoho Mail Enterprise Integration
 */

// Auto-load environment variables if not already populated in the process
if (!getenv('SMTP_PASS')) {
    $envCandidates = [
        dirname(__DIR__) . '/.env.production',
        dirname(__DIR__) . '/.env.dev',
        dirname(__DIR__) . '/.env.local',
        dirname(__DIR__) . '/.env'
    ];
    foreach ($envCandidates as $envFile) {
        if (file_exists($envFile) && is_readable($envFile)) {
            $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            foreach ($lines as $line) {
                $line = trim($line);
                if ($line !== '' && strpos($line, '=') !== false && strpos($line, '#') !== 0) {
                    list($name, $value) = explode('=', $line, 2);
                    $name = trim($name);
                    $value = trim($value, " \t\n\r\0\x0B\"'");
                    putenv("{$name}={$value}");
                    $_ENV[$name] = $value;
                    $_SERVER[$name] = $value;
                }
            }
            if (getenv('SMTP_PASS')) {
                break;
            }
        }
    }
}

$smtpUser = getenv('SMTP_USER') ?: 'contact-us@hexalearn.com';
$fromEmail = getenv('SMTP_FROM_EMAIL') ?: $smtpUser;

return [
    'host'       => getenv('SMTP_HOST') ?: 'smtp.zoho.com',
    'port'       => (int)(getenv('SMTP_PORT') ?: 465),
    'secure'     => getenv('SMTP_SECURE') ?: 'ssl',
    'username'   => $smtpUser,
    'password'   => getenv('SMTP_PASS') ?: 'XplTdnq@m12x',
    'from_email' => $fromEmail,
    'from_name'  => getenv('SMTP_FROM_NAME') ?: 'HexaLearn',
    'admin_recipients' => [
        'contact-us@hexalearn.com'
    ]
];
