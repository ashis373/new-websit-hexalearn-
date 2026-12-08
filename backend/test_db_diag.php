<?php
/**
 * HexaLearn Database Diagnostic Tool (Tests multiple PDO configurations)
 */
header('Content-Type: text/plain; charset=utf-8');

echo "=== DATABASE CONNECTION DIAGNOSTIC ===\n\n";

$dbname = 'u413479707_webtransform';
$user = 'u413479707_transofrmdev';
$pass = 'transFormWebSite$777';

$hosts = [
    'localhost',
    '127.0.0.1',
    'localhost;unix_socket=/var/run/mysqld/mysqld.sock',
    'localhost;unix_socket=/tmp/mysql.sock'
];

foreach ($hosts as $h) {
    echo "Testing Host / DSN: [{$h}] with DB [{$dbname}] and User [{$user}]...\n";
    try {
        $dsn = "mysql:host={$h};dbname={$dbname};charset=utf8mb4";
        $pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_TIMEOUT => 3
        ]);
        echo " >> SUCCESS! Connected via: {$h}\n\n";
        
        // Show tables
        $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
        echo " >> Tables in database (" . count($tables) . "):\n";
        foreach ($tables as $t) {
            echo "    - {$t}\n";
        }
        exit;
    } catch (PDOException $e) {
        echo " >> FAILED: " . $e->getMessage() . "\n\n";
    }
}

echo "=== ALL ATTEMPTS COMPLETED ===\n";
