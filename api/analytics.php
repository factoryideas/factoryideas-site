<?php
require_once __DIR__ . '/_ratelimit.php';

header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');
fi_cors_headers(); // só factoryideas.ao / www.factoryideas.ao (nunca "*")

const FI_MAX_VISITS = 50000; // tecto de registos em visits.json (os mais antigos são descartados)

$dataDir = __DIR__ . '/../data';
$visitsFile = $dataDir . '/visits.json';

/**
 * Token de leitura das estatísticas. Nunca em claro no código. Fontes, por ordem:
 *  1) variável de ambiente FI_STATS_TOKEN (valor em claro);
 *  2) ficheiro fora do webroot ../../.fi_stats_token (valor em claro);
 *  3) ficheiro api/stats-token.sha256 (só o SHA-256 hex do token; pode ir no repositório).
 * Devolve sempre o SHA-256 hex do token esperado ('' se não configurado).
 */
function fi_stats_token_hash() {
    $t = getenv('FI_STATS_TOKEN');
    if (is_string($t) && trim($t) !== '') return hash('sha256', trim($t));
    $file = __DIR__ . '/../../.fi_stats_token';
    if (is_readable($file)) {
        $t = trim((string) file_get_contents($file));
        if ($t !== '') return hash('sha256', $t);
    }
    $hashFile = __DIR__ . '/stats-token.sha256';
    if (is_readable($hashFile)) {
        $h = strtolower(trim((string) file_get_contents($hashFile)));
        if (preg_match('/^[0-9a-f]{64}$/', $h)) return $h;
    }
    return '';
}

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

if (!file_exists($visitsFile)) {
    file_put_contents($visitsFile, json_encode([]));
}

function getClientIP() {
    $keys = ['HTTP_CF_CONNECTING_IP', 'HTTP_X_FORWARDED_FOR', 'HTTP_X_REAL_IP', 'REMOTE_ADDR'];
    foreach ($keys as $key) {
        if (!empty($_SERVER[$key])) {
            $ip = explode(',', $_SERVER[$key])[0];
            return trim($ip);
        }
    }
    return 'unknown';
}

function loadVisits($file) {
    $data = file_get_contents($file);
    return json_decode($data, true) ?: [];
}

function saveVisits($file, $visits) {
    file_put_contents($file, json_encode($visits), LOCK_EX);
}

// POST — register a visit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Só aceitamos pedidos vindos do próprio site (Origin/Referer); sem Referer/Origin → rejeitado.
    if (!in_array(fi_request_origin_host(), fi_allowed_hosts(), true)) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden']);
        exit;
    }
    // Rate limit: 30 pedidos / 10 min por IP
    if (!fi_rate_limit('analytics', 30, 600)) {
        http_response_code(429);
        echo json_encode(['error' => 'Too many requests']);
        exit;
    }

    $visits = loadVisits($visitsFile);
    $ip = getClientIP();
    $now = date('Y-m-d H:i:s');
    $today = date('Y-m-d');
    $page = isset($_POST['page']) ? fi_clean($_POST['page'], 200) : '/';
    if ($page === '' || $page[0] !== '/') $page = '/';
    $ref = isset($_POST['referrer']) ? fi_clean($_POST['referrer'], 300) : '';
    if ($ref !== '' && !preg_match('#^https?://#i', $ref)) $ref = '';
    $ua = isset($_SERVER['HTTP_USER_AGENT']) ? fi_clean($_SERVER['HTTP_USER_AGENT'], 300) : '';
    $lang = isset($_POST['lang']) ? fi_clean($_POST['lang'], 10) : 'pt';
    if (!preg_match('/^[a-zA-Z-]{2,10}$/', $lang)) $lang = 'pt';

    // Skip bots
    $botPatterns = ['bot', 'crawl', 'spider', 'slurp', 'mediapartners', 'semrush', 'ahref'];
    $isBot = false;
    foreach ($botPatterns as $bp) {
        if (stripos($ua, $bp) !== false) { $isBot = true; break; }
    }

    if (!$isBot) {
        $visits[] = [
            'ip' => hash('sha256', $ip . 'fi_salt_2026'),
            'ip_short' => substr($ip, 0, strrpos($ip, '.')) . '.*',
            'date' => $now,
            'day' => $today,
            'page' => $page,
            'referrer' => $ref,
            'lang' => $lang,
            'device' => detectDevice($ua)
        ];

        // Keep only last 90 days
        $cutoff = date('Y-m-d', strtotime('-90 days'));
        $visits = array_values(array_filter($visits, function($v) use ($cutoff) {
            return isset($v['day']) && $v['day'] >= $cutoff;
        }));
        // Tecto de registos: descartar os mais antigos
        if (count($visits) > FI_MAX_VISITS) {
            $visits = array_slice($visits, -FI_MAX_VISITS);
        }

        saveVisits($visitsFile, $visits);
    }

    echo json_encode(['ok' => true]);
    exit;
}

// GET — return stats (protected by token)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $expected = fi_stats_token_hash();
    if ($expected === '') {
        http_response_code(403);
        echo json_encode(['error' => 'Stats token not configured (FI_STATS_TOKEN)']);
        exit;
    }
    // Token no header X-Stats-Token (ou Authorization: Bearer); ?token= mantido por compatibilidade.
    $token = '';
    if (!empty($_SERVER['HTTP_X_STATS_TOKEN'])) {
        $token = $_SERVER['HTTP_X_STATS_TOKEN'];
    } elseif (!empty($_SERVER['HTTP_AUTHORIZATION']) && stripos($_SERVER['HTTP_AUTHORIZATION'], 'Bearer ') === 0) {
        $token = substr($_SERVER['HTTP_AUTHORIZATION'], 7);
    } elseif (isset($_GET['token'])) {
        $token = $_GET['token'];
    }
    $token = is_string($token) ? trim($token) : '';
    if ($token === '' || !hash_equals($expected, hash('sha256', $token))) {
        http_response_code(403);
        echo json_encode(['error' => 'Unauthorized']);
        exit;
    }

    $visits = loadVisits($visitsFile);
    $today = date('Y-m-d');
    $yesterday = date('Y-m-d', strtotime('-1 day'));
    $weekAgo = date('Y-m-d', strtotime('-7 days'));
    $monthAgo = date('Y-m-d', strtotime('-30 days'));

    // Total visits
    $total = count($visits);
    $uniqueIPs = count(array_unique(array_column($visits, 'ip')));

    // Today
    $todayVisits = array_filter($visits, function($v) use ($today) { return $v['day'] === $today; });
    $todayTotal = count($todayVisits);
    $todayUnique = count(array_unique(array_column($todayVisits, 'ip')));

    // Yesterday
    $yesterdayVisits = array_filter($visits, function($v) use ($yesterday) { return $v['day'] === $yesterday; });
    $yesterdayTotal = count($yesterdayVisits);
    $yesterdayUnique = count(array_unique(array_column($yesterdayVisits, 'ip')));

    // Last 7 days
    $weekVisits = array_filter($visits, function($v) use ($weekAgo) { return $v['day'] >= $weekAgo; });
    $weekTotal = count($weekVisits);
    $weekUnique = count(array_unique(array_column($weekVisits, 'ip')));

    // Last 30 days
    $monthVisits = array_filter($visits, function($v) use ($monthAgo) { return $v['day'] >= $monthAgo; });
    $monthTotal = count($monthVisits);
    $monthUnique = count(array_unique(array_column($monthVisits, 'ip')));

    // Daily breakdown (last 30 days)
    $dailyData = [];
    for ($i = 29; $i >= 0; $i--) {
        $d = date('Y-m-d', strtotime("-{$i} days"));
        $dayVisits = array_filter($visits, function($v) use ($d) { return $v['day'] === $d; });
        $dailyData[] = [
            'date' => $d,
            'label' => date('d/m', strtotime($d)),
            'total' => count($dayVisits),
            'unique' => count(array_unique(array_column($dayVisits, 'ip')))
        ];
    }

    // Top pages
    $pages = array_count_values(array_column($visits, 'page'));
    arsort($pages);
    $topPages = array_slice($pages, 0, 10, true);

    // Languages
    $langs = array_count_values(array_column($visits, 'lang'));
    arsort($langs);

    // Devices
    $devices = array_count_values(array_column($visits, 'device'));
    arsort($devices);

    // Top referrers
    $refs = array_filter(array_column($visits, 'referrer'), function($r) { return !empty($r); });
    $refCounts = array_count_values($refs);
    arsort($refCounts);
    $topRefs = array_slice($refCounts, 0, 10, true);

    // Recent visits (last 20)
    $recent = array_slice(array_reverse($visits), 0, 20);

    echo json_encode([
        'summary' => [
            'total' => $total,
            'unique' => $uniqueIPs,
            'today_total' => $todayTotal,
            'today_unique' => $todayUnique,
            'yesterday_total' => $yesterdayTotal,
            'yesterday_unique' => $yesterdayUnique,
            'week_total' => $weekTotal,
            'week_unique' => $weekUnique,
            'month_total' => $monthTotal,
            'month_unique' => $monthUnique
        ],
        'daily' => $dailyData,
        'pages' => $topPages,
        'languages' => $langs,
        'devices' => $devices,
        'referrers' => $topRefs,
        'recent' => $recent
    ]);
    exit;
}

function detectDevice($ua) {
    if (preg_match('/Mobile|Android.*Mobile|iPhone|iPod/i', $ua)) return 'Mobile';
    if (preg_match('/iPad|Android(?!.*Mobile)|Tablet/i', $ua)) return 'Tablet';
    return 'Desktop';
}
