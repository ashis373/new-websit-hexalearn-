<?php
/**
 * Test API Responses Directly via CLI/Subrequest Simulation
 */

function testEndpoint($file, $method = 'GET', $params = [], $headers = []) {
    $descriptors = [
        0 => ["pipe", "r"],
        1 => ["pipe", "w"],
        2 => ["pipe", "w"]
    ];

    $queryString = http_build_query($params);
    $env = [
        'REQUEST_METHOD' => $method,
        'QUERY_STRING' => $queryString,
        'REQUEST_URI' => "/backend/api/$file" . ($queryString ? "?$queryString" : ''),
        'HTTP_HOST' => 'hexalearn.com',
        'REMOTE_ADDR' => '127.0.0.1'
    ];

    foreach ($headers as $k => $v) {
        $env['HTTP_' . strtoupper(str_replace('-', '_', $k))] = $v;
    }

    $cmd = "php -d variables_order=EGPCS -f \"backend/api/$file\"";
    $process = proc_open($cmd, $descriptors, $pipes, realpath(__DIR__ . '/..'), $env);

    if (is_resource($process)) {
        fclose($pipes[0]);
        $stdout = stream_get_contents($pipes[1]);
        fclose($pipes[1]);
        $stderr = stream_get_contents($pipes[2]);
        fclose($pipes[2]);
        $returnCode = proc_close($process);

        return [
            'code' => $returnCode,
            'stdout' => $stdout,
            'stderr' => $stderr
        ];
    }
    return null;
}

echo "Testing unauthenticated endpoint responses:\n";

// 1. leads.php GET (Protected)
$resLeads = testEndpoint('leads.php', 'GET');
echo "1. leads.php GET unauthenticated: ";
if (strpos($resLeads['stdout'], 'AUTH_REQUIRED') !== false) {
    echo "PASS (Blocked with AUTH_REQUIRED)\n";
} else {
    echo "FAIL: " . substr($resLeads['stdout'], 0, 100) . "\n";
}

// 2. actions.php GET (Protected)
$resActions = testEndpoint('actions.php', 'GET');
echo "2. actions.php GET unauthenticated: ";
if (strpos($resActions['stdout'], 'AUTH_REQUIRED') !== false) {
    echo "PASS (Blocked with AUTH_REQUIRED)\n";
} else {
    echo "FAIL: " . substr($resActions['stdout'], 0, 100) . "\n";
}

// 3. intelligence.php GET (Protected)
$resIntel = testEndpoint('intelligence.php', 'GET');
echo "3. intelligence.php GET unauthenticated: ";
if (strpos($resIntel['stdout'], 'AUTH_REQUIRED') !== false) {
    echo "PASS (Blocked with AUTH_REQUIRED)\n";
} else {
    echo "FAIL: " . substr($resIntel['stdout'], 0, 100) . "\n";
}

// 4. download_resume.php GET (Protected)
$resDownload = testEndpoint('download_resume.php', 'GET', ['file' => 'test.pdf']);
echo "4. download_resume.php GET unauthenticated: ";
if (strpos($resDownload['stdout'], 'AUTH_REQUIRED') !== false || strpos($resDownload['stdout'], 'Invalid or expired download token') !== false) {
    echo "PASS (Blocked without token)\n";
} else {
    echo "FAIL: " . substr($resDownload['stdout'], 0, 100) . "\n";
}

// 5. seo.php GET list (Protected)
$resSeo = testEndpoint('seo.php', 'GET', ['action' => 'list']);
echo "5. seo.php action=list unauthenticated: ";
if (strpos($resSeo['stdout'], 'AUTH_REQUIRED') !== false) {
    echo "PASS (Blocked with AUTH_REQUIRED)\n";
} else {
    echo "FAIL: " . substr($resSeo['stdout'], 0, 100) . "\n";
}

// 6. seo.php GET route=/ (Public)
$resSeoPublic = testEndpoint('seo.php', 'GET', ['route' => '/']);
echo "6. seo.php route=/ public: ";
if (strpos($resSeoPublic['stdout'], 'success') !== false || strpos($resSeoPublic['stdout'], 'title') !== false) {
    echo "PASS (Public metadata returned)\n";
} else {
    echo "FAIL: " . substr($resSeoPublic['stdout'], 0, 100) . "\n";
}
