<?php
require __DIR__ . '/_comum.php';
cors();
try { bd()->query('SELECT 1'); $bd = true; } catch (Exception $e) { $bd = false; }
responder(200, ['ok' => true, 'bd' => $bd, 'servidor' => 'QuimiMoz API 0.1', 'hora' => gmdate('c')]);
