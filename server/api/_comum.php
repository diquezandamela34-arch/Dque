<?php
// Funções partilhadas pela API. Compatível com PHP 7.0 ou superior.
function cfg() {
  static $c = null;
  if ($c === null) {
    $f = __DIR__ . '/config.php';
    if (!file_exists($f)) { responder(500, ['ok' => false, 'erro' => 'Falta o ficheiro config.php no servidor.']); }
    $c = require $f;
  }
  return $c;
}
function cors() {
  $o = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '*';
  $permitidas = cfg()['origens'];
  if (in_array('*', $permitidas, true) || in_array($o, $permitidas, true)) {
    header('Access-Control-Allow-Origin: ' . ($o ?: '*'));
    header('Vary: Origin');
  }
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type');
  if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
}
function responder($cod, $dados) {
  http_response_code($cod);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($dados, JSON_UNESCAPED_UNICODE);
  exit;
}
function bd() {
  static $pdo = null;
  if ($pdo === null) {
    $c = cfg();
    $pdo = new PDO($c['dsn'], isset($c['user']) ? $c['user'] : null, isset($c['password']) ? $c['password'] : null,
      [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  }
  return $pdo;
}
function uuid_valido($s) { return is_string($s) && preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $s); }
function texto($v, $max) { if (!is_string($v)) return null; $v = trim($v); return $v === '' ? null : mb_substr($v, 0, $max); }
function data_sql($iso) { $t = strtotime((string)$iso); return gmdate('Y-m-d H:i:s', $t ? $t : time()); }
