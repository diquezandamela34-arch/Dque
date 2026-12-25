<?php
// Resumo do uso para o investigador: resumo.php?chave=...
require __DIR__ . '/_comum.php';
cors();
$chave = isset($_GET['chave']) ? $_GET['chave'] : '';
if (!hash_equals((string)cfg()['chave_resumo'], (string)$chave)) responder(403, ['ok' => false, 'erro' => 'Chave inválida.']);
$pdo = bd();
$r = [];
$r['dispositivos'] = (int)$pdo->query('SELECT COUNT(*) FROM dispositivos')->fetchColumn();
$r['por_escola'] = $pdo->query('SELECT escola, tipo_escola, COUNT(*) AS aparelhos FROM dispositivos GROUP BY escola, tipo_escola ORDER BY aparelhos DESC')->fetchAll();
$r['licoes'] = $pdo->query("SELECT unidade, item, COUNT(DISTINCT dispositivo) AS aparelhos, COUNT(*) AS aberturas FROM eventos WHERE tipo='licao' GROUP BY unidade, item ORDER BY unidade, item")->fetchAll();
$r['simulacoes'] = $pdo->query("SELECT item, COUNT(DISTINCT dispositivo) AS aparelhos, COUNT(*) AS usos FROM eventos WHERE tipo='simulacao' GROUP BY item ORDER BY aparelhos DESC")->fetchAll();
$r['quizzes'] = $pdo->query("SELECT unidade, COUNT(*) AS tentativas, ROUND(AVG(100.0 * pontos / total), 1) AS media_pct FROM eventos WHERE tipo='quiz' AND total > 0 GROUP BY unidade ORDER BY unidade")->fetchAll();
responder(200, ['ok' => true, 'resumo' => $r]);
