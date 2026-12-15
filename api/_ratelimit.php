<?php
// Rate limit simples por IP, em ficheiro (data/ratelimit/<sha256>.json), partilhado por analytics.php e contact.php.
// Usa REMOTE_ADDR (não confia em X-Forwarded-For, que o cliente pode forjar).

function fi_client_ip() {
    return isset($_SERVER['REMOTE_ADDR']) ? trim($_SERVER['REMOTE_ADDR']) : 'unknown';
}

/**
 * Devolve true se o pedido é permitido, false se o limite foi excedido.
 * @param string $bucket  nome lógico (ex.: 'analytics', 'contact')
 * @param int    $max     n.º máximo de pedidos por janela
 * @param int    $window  janela em segundos
 */
function fi_rate_limit($bucket, $max, $window) {
    $dir = __DIR__ . '/../data/ratelimit';
    if (!is_dir($dir) && !@mkdir($dir, 0755, true)) {
        return true; // sem I/O não bloqueamos o site
    }
    $ip = fi_client_ip();
    $file = $dir . '/' . hash('sha256', $bucket . '|' . $ip) . '.json';
    $now = time();

    $fp = @fopen($file, 'c+');
    if (!$fp) return true;
    if (!flock($fp, LOCK_EX)) { fclose($fp); return true; }

    $hits = json_decode((string) stream_get_contents($fp), true);
    if (!is_array($hits)) $hits = [];
    $hits = array_values(array_filter($hits, function ($t) use ($now, $window) {
        return is_int($t) && $t > $now - $window;
    }));

    $allowed = count($hits) < $max;
    if ($allowed) $hits[] = $now;

    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($hits));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    // Limpeza ocasional de buckets antigos (1 em 50 pedidos)
    if (mt_rand(1, 50) === 1) fi_rate_limit_gc($dir, max($window, 3600));

    return $allowed;
}

function fi_rate_limit_gc($dir, $maxAge) {
    $cutoff = time() - $maxAge;
    foreach ((array) glob($dir . '/*.json') as $f) {
        if (@filemtime($f) < $cutoff) @unlink($f);
    }
}

/** Host (sem porta) do Origin ou, em alternativa, do Referer. '' se ausente/inválido. */
function fi_request_origin_host() {
    foreach (['HTTP_ORIGIN', 'HTTP_REFERER'] as $k) {
        if (!empty($_SERVER[$k]) && $_SERVER[$k] !== 'null') {
            $h = parse_url($_SERVER[$k], PHP_URL_HOST);
            if ($h) return strtolower($h);
        }
    }
    return '';
}

function fi_allowed_hosts() {
    return ['factoryideas.ao', 'www.factoryideas.ao'];
}

/** Envia o header CORS apenas para origens permitidas (nunca "*"). */
function fi_cors_headers() {
    header('Vary: Origin');
    if (!empty($_SERVER['HTTP_ORIGIN'])) {
        $h = strtolower((string) parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST));
        if (in_array($h, fi_allowed_hosts(), true)) {
            header('Access-Control-Allow-Origin: https://' . $h);
            header('Access-Control-Allow-Methods: GET, POST');
            header('Access-Control-Allow-Headers: Content-Type, X-Stats-Token');
        }
    }
}

/** Corta uma string a $max caracteres (UTF-8), sem tags nem caracteres de controlo. */
function fi_clean($v, $max) {
    $v = is_string($v) ? $v : '';
    $v = strip_tags($v);
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v);
    if ($v === null) $v = '';
    if (function_exists('mb_substr')) return mb_substr($v, 0, $max, 'UTF-8');
    return substr($v, 0, $max);
}
