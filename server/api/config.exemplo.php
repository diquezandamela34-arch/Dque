<?php
// Copie este ficheiro para config.php e preencha com os dados da base de dados.
return [
  // MySQL/MariaDB (por exemplo, o do My Cloud, criado pelo phpMyAdmin)
  'dsn'      => 'mysql:host=127.0.0.1;port=3306;dbname=quimimoz;charset=utf8mb4',
  'user'     => 'quimimoz',
  'password' => 'MUDE-ESTA-SENHA',
  // Chave para ver o resumo dos dados (resumo.php?chave=...). Use uma frase longa.
  'chave_resumo' => 'MUDE-ESTA-CHAVE',
  // Origens autorizadas a chamar a API ('*' aceita todas; o app Android usa https://localhost).
  'origens'  => ['*'],
];
