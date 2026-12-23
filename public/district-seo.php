<?php
/**
 * LankaProperty.lk — Server-Rendered SEO Landing Pages for All 25 Sri Lanka Districts
 * Served to Googlebot, Bingbot, AI Search Crawlers & Social Bots on /districts/<slug>
 */

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: public, max-age=1800');

$rawDistrict = isset($_GET['district']) ? trim((string)$_GET['district']) : 'colombo';
$slug = strtolower(trim(preg_replace('/[^a-zA-Z0-9-]+/', '-', $rawDistrict), '-'));
$districtName = ucwords(str_replace('-', ' ', $slug));
$baseUrl = 'https://lankaproperty.lk';
$canonicalUrl = $baseUrl . '/districts/' . $slug;

$title = "Land, Houses & Property for Sale in {$districtName} | LankaProperty.lk";
$description = "Browse verified land for sale, houses, villas, apartments, and commercial properties in {$districtName} District, Sri Lanka. Direct owner and agent contact on LankaProperty.lk.";
$imageUrl = 'https://lankaproperty.lk/icon-512.png';

$supabaseUrl = 'https://xmvhnzuidwpwvdnyydio.supabase.co';
$supabaseKey = 'sb_publishable_2LUs3ORDsu4TrHUQOlsXyw_xP9KgxP9';
$listings = [];

if (function_exists('curl_init')) {
    $apiUrl = $supabaseUrl . '/rest/v1/properties?select=title,slug,city,district,price_lkr,property_type,purpose&publication_status=eq.published&district=ilike.' . rawurlencode($districtName) . '&order=published_at.desc&limit=20';
    $ch = curl_init($apiUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 4);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'apikey: ' . $supabaseKey,
        'Authorization: Bearer ' . $supabaseKey,
        'Accept: application/json'
    ]);
    $res = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($code === 200 && is_string($res)) {
        $decoded = json_decode($res, true);
        if (is_array($decoded)) $listings = $decoded;
    }
}
?>
<!doctype html>
<html lang="en-LK">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= htmlspecialchars($title, ENT_QUOTES, 'UTF-8') ?></title>
  <meta name="description" content="<?= htmlspecialchars($description, ENT_QUOTES, 'UTF-8') ?>" />
  <link rel="canonical" href="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
  <meta property="og:title" content="<?= htmlspecialchars($title, ENT_QUOTES, 'UTF-8') ?>" />
  <meta property="og:description" content="<?= htmlspecialchars($description, ENT_QUOTES, 'UTF-8') ?>" />
  <meta property="og:url" content="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>" />
  <meta property="og:site_name" content="LankaProperty.lk" />
  <meta property="og:image" content="<?= htmlspecialchars($imageUrl, ENT_QUOTES, 'UTF-8') ?>" />
  <script type="application/ld+json">
  <?= json_encode([
      '@context' => 'https://schema.org',
      '@type' => 'CollectionPage',
      'name' => $title,
      'description' => $description,
      'url' => $canonicalUrl,
      'isPartOf' => [
          '@type' => 'WebSite',
          'name' => 'LankaProperty.lk',
          'url' => $baseUrl . '/',
      ],
  ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?>
  </script>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FAFBF9; color: #18251E; margin: 0; padding: 32px;">
  <main style="max-width: 820px; margin: 0 auto;">
    <h1>Properties for Sale &amp; Rent in <?= htmlspecialchars($districtName, ENT_QUOTES, 'UTF-8') ?> District, Sri Lanka</h1>
    <p><?= htmlspecialchars($description, ENT_QUOTES, 'UTF-8') ?></p>
    <?php if (count($listings) > 0): ?>
    <h2>Featured Listings in <?= htmlspecialchars($districtName, ENT_QUOTES, 'UTF-8') ?></h2>
    <ul>
      <?php foreach ($listings as $item):
        $itemSlug = trim((string)($item['slug'] ?? ''));
        $itemTitle = trim((string)($item['title'] ?? 'Property Listing'));
        if ($itemSlug === '') continue;
      ?>
      <li>
        <a href="<?= htmlspecialchars($baseUrl . '/properties/' . rawurlencode($itemSlug), ENT_QUOTES, 'UTF-8') ?>">
          <?= htmlspecialchars($itemTitle, ENT_QUOTES, 'UTF-8') ?>
        </a>
      </li>
      <?php endforeach; ?>
    </ul>
    <?php endif; ?>
    <nav aria-label="Marketplace Links">
      <a href="<?= $baseUrl ?>/">LankaProperty.lk Home</a> ·
      <a href="<?= $baseUrl ?>/properties?type=land">Land for Sale</a> ·
      <a href="<?= $baseUrl ?>/properties?purpose=buy">Houses for Sale</a> ·
      <a href="<?= $baseUrl ?>/districts">All 25 Districts</a>
    </nav>
  </main>
</body>
</html>
