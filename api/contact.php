<?php
// Formulário de contacto: valida, limita por IP, guarda em data/mensagens.json e envia email.
require_once __DIR__ . '/_ratelimit.php';

header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');
fi_cors_headers();

// Destinatário: FI_CONTACT_TO (variável de ambiente) ou geral@factoryideas.ao
$envTo = getenv('FI_CONTACT_TO');
define('CONTACT_TO', (is_string($envTo) && filter_var(trim($envTo), FILTER_VALIDATE_EMAIL)) ? trim($envTo) : 'geral@factoryideas.ao');
define('CONTACT_FROM', 'no-reply@factoryideas.ao');

function fi_json_exit($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    fi_json_exit(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Só pedidos vindos do site
if (!in_array(fi_request_origin_host(), fi_allowed_hosts(), true)) {
    fi_json_exit(403, ['ok' => false, 'error' => 'Forbidden']);
}

// 5 envios / 15 min por IP
if (!fi_rate_limit('contact', 5, 900)) {
    fi_json_exit(429, ['ok' => false, 'error' => 'Demasiados pedidos. Tente novamente mais tarde.']);
}

// Corpo: JSON (fetch) ou form-urlencoded
$raw = file_get_contents('php://input');
$in = json_decode((string) $raw, true);
if (!is_array($in)) $in = $_POST;

// Honeypot: campo "website" tem de vir vazio (bots preenchem-no)
if (isset($in['website']) && trim((string) $in['website']) !== '') {
    fi_json_exit(200, ['ok' => true]); // resposta "normal" para não dar pistas ao bot
}

$nome     = fi_clean(isset($in['nome']) ? $in['nome'] : '', 120);
$empresa  = fi_clean(isset($in['empresa']) ? $in['empresa'] : '', 120);
$telefone = fi_clean(isset($in['telefone']) ? $in['telefone'] : '', 30);
$email    = fi_clean(isset($in['email']) ? $in['email'] : '', 254);
$servico  = fi_clean(isset($in['servico']) ? $in['servico'] : '', 80);
$mensagem = fi_clean(isset($in['mensagem']) ? $in['mensagem'] : '', 3000);

// Nunca permitir quebras de linha em campos que vão para headers de email
$nome  = str_replace(["\r", "\n"], ' ', $nome);
$email = str_replace(["\r", "\n", ' '], '', $email);

$errors = [];
if (trim($nome) === '') $errors[] = 'nome';
if (trim($mensagem) === '') $errors[] = 'mensagem';
if ($email !== '' && !preg_match('/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/', $email)) $errors[] = 'email';
if ($telefone !== '' && !preg_match('/^[0-9+().\s\-]{6,30}$/', $telefone)) $errors[] = 'telefone';
if ($errors) {
    fi_json_exit(422, ['ok' => false, 'error' => 'Campos inválidos', 'fields' => $errors]);
}

// 1) Guardar em data/mensagens.json (pasta com Deny from all)
$dataDir = __DIR__ . '/../data';
$file = $dataDir . '/mensagens.json';
if (!is_dir($dataDir)) @mkdir($dataDir, 0755, true);

$entry = [
    'id'       => (int) round(microtime(true) * 1000),
    'data'     => date('c'),
    'nome'     => $nome,
    'empresa'  => $empresa,
    'telefone' => $telefone,
    'email'    => $email,
    'servico'  => $servico,
    'mensagem' => $mensagem,
    'ip'       => hash('sha256', fi_client_ip() . 'fi_salt_2026'),
    'lida'     => false,
];

$saved = false;
$fp = @fopen($file, 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    $list = json_decode((string) stream_get_contents($fp), true);
    if (!is_array($list)) $list = [];
    $list[] = $entry;
    if (count($list) > 5000) $list = array_slice($list, -5000);
    ftruncate($fp, 0);
    rewind($fp);
    $saved = fwrite($fp, json_encode($list, JSON_UNESCAPED_UNICODE)) !== false;
    fflush($fp);
    flock($fp, LOCK_UN);
}
if ($fp) fclose($fp);

// 2) Enviar email (headers escapados contra header injection)
$subjectRaw = 'Novo pedido no site' . ($servico !== '' ? ' — ' . $servico : '') . ' — ' . $nome;
$subjectRaw = str_replace(["\r", "\n"], ' ', $subjectRaw);
$subject = '=?UTF-8?B?' . base64_encode($subjectRaw) . '?=';

$body  = "Novo pedido recebido em www.factoryideas.ao\n\n";
$body .= "Nome:     " . $nome . "\n";
$body .= "Empresa:  " . $empresa . "\n";
$body .= "Telefone: " . $telefone . "\n";
$body .= "Email:    " . $email . "\n";
$body .= "Serviço:  " . $servico . "\n";
$body .= "Data:     " . date('d/m/Y H:i') . "\n\n";
$body .= "Mensagem:\n" . $mensagem . "\n";

$headers  = "From: Site Factory Ideas <" . CONTACT_FROM . ">\r\n";
if ($email !== '') $headers .= "Reply-To: " . $email . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";
$headers .= "X-Mailer: factoryideas-site\r\n";

$mailed = @mail(CONTACT_TO, $subject, $body, $headers, '-f' . CONTACT_FROM);

if (!$saved && !$mailed) {
    fi_json_exit(500, ['ok' => false, 'error' => 'Não foi possível registar a mensagem.']);
}
fi_json_exit(200, ['ok' => true, 'saved' => (bool) $saved, 'mailed' => (bool) $mailed]);
