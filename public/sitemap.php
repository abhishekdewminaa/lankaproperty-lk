<?php
header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');

$baseUrl = 'https://lankaproperty.lk';
$today = gmdate('Y-m-d');

$supabaseUrl = 'https://xmvhnzuidwpwvdnyydio.supabase.co';
$supabaseKey = 'sb_publishable_2LUs3ORDsu4TrHUQOlsXyw_xP9KgxP9';

$seenUrls = [];

function emitUrl($loc, $lastmod, $changefreq, $priority, &$seenUrls) {
    if (isset($seenUrls[$loc])) return;
    $seenUrls[$loc] = true;
    $safeLoc = htmlspecialchars($loc, ENT_XML1, 'UTF-8');
    $safeMod = htmlspecialchars($lastmod, ENT_XML1, 'UTF-8');
    echo "  <url>\n";
    echo "    <loc>{$safeLoc}</loc>\n";
    echo "    <lastmod>{$safeMod}</lastmod>\n";
    echo "    <changefreq>{$changefreq}</changefreq>\n";
    echo "    <priority>{$priority}</priority>\n";
    echo "  </url>\n";
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

// 1. Core Marketplace Pages
$coreRoutes = [
    ['/', 'daily', '1.0'],
    ['/properties', 'daily', '0.95'],
    ['/properties?purpose=buy', 'daily', '0.90'],
    ['/properties?purpose=rent', 'daily', '0.90'],
    ['/properties?type=land', 'daily', '0.90'],
    ['/properties?type=house', 'daily', '0.85'],
    ['/properties?type=apartment', 'daily', '0.85'],
    ['/properties?type=hotel', 'weekly', '0.80'],
    ['/properties?type=business', 'weekly', '0.80'],
    ['/developments', 'weekly', '0.85'],
    ['/wanted', 'daily', '0.80'],
    ['/advertising-packages', 'monthly', '0.75'],
    ['/list-property', 'monthly', '0.75'],
    ['/districts', 'weekly', '0.80'],
];

foreach ($coreRoutes as $route) {
    emitUrl($baseUrl . $route[0], $today, $route[1], $route[2], $seenUrls);
}

// 2. All 25 Sri Lanka District Pages
$districts = [
    'colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya',
    'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar',
    'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee',
    'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla',
    'monaragala', 'ratnapura', 'kegalle'
];

foreach ($districts as $district) {
    emitUrl($baseUrl . '/districts/' . $district, $today, 'weekly', '0.80', $seenUrls);
}

// 3. Live Published Property Listings from Supabase
$endpoint = $supabaseUrl . '/rest/v1/properties?select=slug,updated_at,published_at&publication_status=eq.published&order=published_at.desc&limit=2000';

if (function_exists('curl_init')) {
    $ch = curl_init($endpoint);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'apikey: ' . $supabaseKey,
        'Authorization: Bearer ' . $supabaseKey,
        'Accept: application/json'
    ]);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode === 200 && is_string($response)) {
        $rows = json_decode($response, true);
        if (is_array($rows)) {
            foreach ($rows as $row) {
                $slug = isset($row['slug']) ? trim((string)$row['slug']) : '';
                if ($slug === '') continue;
                $rawDate = $row['updated_at'] ?? $row['published_at'] ?? $today;
                $lastmod = preg_match('/^\d{4}-\d{2}-\d{2}/', (string)$rawDate, $m) ? $m[0] : $today;
                emitUrl($baseUrl . '/properties/' . rawurlencode($slug), $lastmod, 'weekly', '0.85', $seenUrls);
            }
        }
    }
}

echo "</urlset>\n";
