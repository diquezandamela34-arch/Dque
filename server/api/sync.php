<?php
// Recebe do aplicativo o perfil escolar (sem nome) e os registos de uso ainda não enviados.
require __DIR__ . '/_comum.php';
cors();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, ['ok' => false, 'erro' => 'Use POST.']);
$raw = file_get_contents('php://input');
if (strlen($raw) > 2000000) responder(413, ['ok' => false, 'erro' => 'Pedido demasiado grande.']);
$j = json_decode($raw, true);
if (!is_array($j) || !uuid_valido(isset($j['dispositivo']) ? $j['dispositivo'] : null)) responder(400, ['ok' => false, 'erro' => 'Pedido inválido.']);

$disp = strtolower($j['dispositivo']);
$p = isset($j['perfil']) && is_array($j['perfil']) ? $j['perfil'] : [];
$agora = gmdate('Y-m-d H:i:s');
$classes = isset($p['classes']) && is_array($p['classes']) ? implode(',', array_slice(array_map('strval', $p['classes']), 0, 5)) : null;

$pdo = bd();
$pdo->beginTransaction();
try {
  $ex = $pdo->prepare('SELECT 1 FROM dispositivos WHERE id = ?'); $ex->execute([$disp]);
  if ($ex->fetchColumn()) {
    $st = $pdo->prepare('UPDATE dispositivos SET escola=COALESCE(?, escola), tipo_escola=COALESCE(?, tipo_escola), distrito=COALESCE(?, distrito), classes=COALESCE(?, classes), experiencia=COALESCE(?, experiencia), versao_app=COALESCE(?, versao_app), ultima_sync=? WHERE id=?');
    $st->execute([texto(isset($p['escola']) ? $p['escola'] : null, 160), texto(isset($p['tipoEscola']) ? $p['tipoEscola'] : null, 20), texto(isset($p['distrito']) ? $p['distrito'] : null, 80),
      $classes, texto(isset($p['experiencia']) ? $p['experiencia'] : null, 40), texto(isset($j['versao']) ? $j['versao'] : null, 20), $agora, $disp]);
  } else {
    $st = $pdo->prepare('INSERT INTO dispositivos (id, escola, tipo_escola, distrito, classes, experiencia, versao_app, criado_em, ultima_sync) VALUES (?,?,?,?,?,?,?,?,?)');
    $st->execute([$disp, texto(isset($p['escola']) ? $p['escola'] : null, 160), texto(isset($p['tipoEscola']) ? $p['tipoEscola'] : null, 20), texto(isset($p['distrito']) ? $p['distrito'] : null, 80),
      $classes, texto(isset($p['experiencia']) ? $p['experiencia'] : null, 40), texto(isset($j['versao']) ? $j['versao'] : null, 20), $agora, $agora]);
  }
  $tipos = ['perfil', 'licao', 'simulacao', 'quiz'];
  $ins = $pdo->prepare('INSERT INTO eventos (evento_id, dispositivo, tipo, unidade, item, pontos, total, ocorrido_em, recebido_em) VALUES (?,?,?,?,?,?,?,?,?)');
  $novos = 0; $evs = isset($j['eventos']) && is_array($j['eventos']) ? array_slice($j['eventos'], 0, 5000) : [];
  foreach ($evs as $e) {
    if (!is_array($e) || !uuid_valido(isset($e['id']) ? $e['id'] : null) || !in_array(isset($e['tipo']) ? $e['tipo'] : '', $tipos, true)) continue;
    try {
      $ins->execute([strtolower($e['id']), $disp, $e['tipo'], texto(isset($e['unidade']) ? $e['unidade'] : null, 8), texto(isset($e['item']) ? $e['item'] : null, 64),
        isset($e['pontos']) ? (int)$e['pontos'] : null, isset($e['total']) ? (int)$e['total'] : null, data_sql(isset($e['em']) ? $e['em'] : ''), $agora]);
      $novos++;
    } catch (PDOException $dup) { /* registo já recebido antes: ignorar */ }
  }
  $pdo->commit();
  responder(200, ['ok' => true, 'recebidos' => $novos]);
} catch (Exception $err) {
  $pdo->rollBack();
  responder(500, ['ok' => false, 'erro' => 'Erro ao gravar na base de dados.']);
}
