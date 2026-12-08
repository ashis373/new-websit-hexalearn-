<?php
/**
 * HexaLearn Enterprise Database Connection Manager
 * Zero-Clash Multi-Environment Architecture
 * 
 * Supports 3 Dedicated Environments:
 * 1. `local` (Local developer machine: Localhost / 127.0.0.1 / XAMPP) -> reads .env.local
 * 2. `dev`   (Shared dev server: https://hexalearn.com/dev/website-transformation/) -> reads .env.dev or server env
 * 3. `production` (Future production environment) -> reads .env.production or server env
 * 
 * Automatic Isolation:
 * - When running on hexalearn.com, local credentials (.env.local) are completely ignored.
 * - When running on localhost, dev credentials (.env.dev) are completely ignored.
 * - Both environments can exist side-by-side with zero collision.
 */

// Universal string polyfills for PHP 7.4 compatibility
if (!function_exists('str_contains')) {
    function str_contains($haystack, $needle) {
        return $needle !== '' && mb_strpos($haystack, $needle) !== false;
    }
}
if (!function_exists('str_starts_with')) {
    function str_starts_with($haystack, $needle) {
        return (string)$needle !== '' && strncmp($haystack, $needle, strlen($needle)) === 0;
    }
}

class Database {
    private static $instance = null;

    /**
     * Determine active environment: 'local', 'dev', or 'production'
     * Enforces strict environment isolation and precedence
     */
    public static function getEnvironment() {
        // 1. Explicit server or process environment variable takes FIRST precedence
        $appEnv = getenv('APP_ENV');
        if ($appEnv === false || trim($appEnv) === '') {
            $appEnv = $_SERVER['APP_ENV'] ?? $_ENV['APP_ENV'] ?? '';
        }
        if (!empty($appEnv)) {
            $env = strtolower(trim($appEnv));
            if ($env === 'prod' || $env === 'production') return 'production';
            if ($env === 'dev' || $env === 'development' || $env === 'staging') return 'dev';
            if ($env === 'local') return 'local';
        }

        $httpHost   = strtolower($_SERVER['HTTP_HOST'] ?? '');
        $serverName = strtolower($_SERVER['SERVER_NAME'] ?? '');
        $requestUri = $_SERVER['REQUEST_URI'] ?? '';

        // 2. If running on remote domain hexalearn.com
        if (str_contains($httpHost, 'hexalearn.com') || str_contains($serverName, 'hexalearn.com')) {
            if (str_contains($requestUri, '/dev/') || str_contains($httpHost, 'dev.')) {
                return 'dev';
            }
            return 'production'; // Root hexalearn.com resolves strictly to production
        }

        // 3. If running in CLI on Windows local machine
        if (php_sapi_name() === 'cli') {
            $os = strtoupper(substr(PHP_OS, 0, 3));
            if ($os === 'WIN') {
                return 'local';
            }
        }

        // 4. If running on localhost / LAN IP
        if (str_contains($httpHost, 'localhost') || str_contains($httpHost, '127.0.0.1') || str_starts_with($httpHost, '192.168.')) {
            return 'local';
        }

        return 'dev';
    }

    /**
     * Load environment configuration safely based on active environment tier
     * Strict isolation: Production NEVER loads or falls back to development credentials
     */
    private static function loadEnv() {
        $env = self::getEnvironment();

        // Specific environment file candidates in strict priority order per tier
        $candidates = [];
        if ($env === 'production') {
            $candidates = [
                __DIR__ . '/.env.production',
                dirname(__DIR__) . '/.env.production'
            ];
        } else if ($env === 'dev') {
            $candidates = [
                __DIR__ . '/.env.dev',
                dirname(__DIR__) . '/.env.dev',
                __DIR__ . '/.env.dev.local'
            ];
        } else {
            // Local environment
            $candidates = [
                __DIR__ . '/.env.local',
                dirname(__DIR__) . '/.env.local',
                __DIR__ . '/.env'
            ];
        }

        foreach ($candidates as $file) {
            if (file_exists($file) && is_readable($file)) {
                $lines = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                foreach ($lines as $line) {
                    $line = trim($line);
                    if ($line === '' || str_starts_with($line, '#')) {
                        continue;
                    }
                    if (str_contains($line, '=')) {
                        list($name, $value) = explode('=', $line, 2);
                        $name = trim($name);
                        $value = trim($value, " \t\n\r\0\x0B\"'");
                        putenv("{$name}={$value}");
                        $_ENV[$name] = $value;
                        $_SERVER[$name] = $value;
                    }
                }
                break;
            }
        }
    }

    public static function getConnection() {
        if (self::$instance === null) {
            self::loadEnv();

            $env = self::getEnvironment();

            // Local development default fallback (XAMPP standard)
            $defaultHost     = '127.0.0.1';
            $defaultPort     = '3306';
            $defaultDbName   = ($env === 'local') ? 'website-transformation' : '';
            $defaultUser     = ($env === 'local') ? 'root' : '';
            $defaultPassword = '';

            // Configuration priority: Environment Variables / Environment Config File
            $host     = getenv('DB_HOST')     ?: $defaultHost;
            $port     = getenv('DB_PORT')     ?: $defaultPort;
            $dbname   = getenv('DB_NAME')     ?: $defaultDbName;
            $username = getenv('DB_USER')     ?: $defaultUser;
            $password = getenv('DB_PASSWORD') !== false && getenv('DB_PASSWORD') !== '' 
                ? getenv('DB_PASSWORD') 
                : (getenv('DB_PASS') !== false ? getenv('DB_PASS') : $defaultPassword);
            $charset  = 'utf8mb4';

            if (empty($dbname) || empty($username)) {
                throw new Exception("Database Configuration Missing: DB_NAME and DB_USER must be set for environment '{$env}'. (Detected Host: " . ($_SERVER['HTTP_HOST'] ?? 'CLI') . ")");
            }

            $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset={$charset}";

            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];

            try {
                self::$instance = new PDO($dsn, $username, $password, $options);
            } catch (PDOException $e) {
                // Secure error message that hides passwords and raw credentials
                if ($env === 'production') {
                    error_log("Database Connection Error: " . $e->getMessage());
                    throw new Exception("Database Connection Error: Service temporarily unavailable.");
                }
                throw new Exception("Database Connection Error ({$env}): Unable to connect to database '{$dbname}'.");
            }
        }

        return self::$instance;
    }
}
