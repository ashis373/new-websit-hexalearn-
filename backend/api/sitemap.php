<?php
/**
 * HexaLearn Enterprise Dynamic Sitemap Generator
 * Phase 3AY: XML Sitemap generated from published canonical routes in SEO database
 */

header('Content-Type: application/xml; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if (file_exists(__DIR__ . '/../db.php')) {
    require_once __DIR__ . '/../db.php';
} elseif (file_exists(__DIR__ . '/../../db.php')) {
    require_once __DIR__ . '/../../db.php';
}

$baseUrl = 'https://hexalearn.com';

try {
    $pdo = Database::getConnection();
    $stmt = $pdo->query("SELECT page_route, canonical_url, last_modified FROM seo_metadata WHERE status = 'PUBLISHED' AND is_indexable = 1 ORDER BY page_route ASC");
    $routes = $stmt->fetchAll();
} catch (Exception $e) {
    // Static fallback list if DB offline
    $routes = [
        ['page_route' => '/', 'canonical_url' => 'https://hexalearn.com/', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/about-hexalearn', 'canonical_url' => 'https://hexalearn.com/about-hexalearn', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/why-hexalearn', 'canonical_url' => 'https://hexalearn.com/why-hexalearn', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/company/how-we-work', 'canonical_url' => 'https://hexalearn.com/company/how-we-work', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/company/quality-security', 'canonical_url' => 'https://hexalearn.com/company/quality-security', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/global-presence', 'canonical_url' => 'https://hexalearn.com/global-presence', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/company/careers', 'canonical_url' => 'https://hexalearn.com/company/careers', 'last_modified' => date('Y-m-d')],
        ['page_route' => '/case-studies', 'canonical_url' => 'https://hexalearn.com/case-studies', 'last_modified' => date('Y-m-d')],
    ];
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
<?php foreach ($routes as $route): 
    $loc = !empty($route['canonical_url']) ? htmlspecialchars($route['canonical_url']) : $baseUrl . htmlspecialchars($route['page_route']);
    $priority = ($route['page_route'] === '/') ? '1.0' : (strpos($route['page_route'], '/services') === 0 ? '0.8' : '0.7');
    $changefreq = ($route['page_route'] === '/') ? 'weekly' : 'monthly';
    $lastmod = !empty($route['last_modified']) ? date('Y-m-d', strtotime($route['last_modified'])) : date('Y-m-d');
?>
    <url>
        <loc><?= $loc ?></loc>
        <lastmod><?= $lastmod ?></lastmod>
        <changefreq><?= $changefreq ?></changefreq>
        <priority><?= $priority ?></priority>
    </url>
<?php endforeach; ?>
</urlset>
