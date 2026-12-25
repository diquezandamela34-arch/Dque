# QuimiMoz: prepara os ficheiros da API com a senha da base de dados (a senha nao fica guardada neste computador).
$ErrorActionPreference = 'Stop'
$dest = Join-Path $env:TEMP 'quimimoz-api'
Remove-Item $dest -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path $dest | Out-Null
$src = Join-Path $PSScriptRoot 'api'
foreach ($f in '_comum.php','health.php','sync.php','resumo.php') { Copy-Item (Join-Path $src $f) $dest }

function Ler($msg) {
  $s = Read-Host -AsSecureString $msg
  $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($b) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}
Write-Host ''
$senha = Ler 'Senha do utilizador quimimoz da base de dados (a que criou no phpMyAdmin)'
if ([string]::IsNullOrEmpty($senha)) { Write-Host 'A senha ficou vazia. Nada foi feito.'; exit 1 }
$chave = Ler 'Chave para ver o resumo dos dados (uma frase longa a sua escolha)'
if ([string]::IsNullOrEmpty($chave)) { Write-Host 'A chave ficou vazia. Nada foi feito.'; exit 1 }

function Esc($t) { return $t.Replace('\', '\\').Replace("'", "\'") }
$cfg = "<?php`nreturn [`n  'dsn' => 'mysql:host=127.0.0.1;port=3306;dbname=quimimoz;charset=utf8mb4',`n  'user' => 'quimimoz',`n  'password' => '" + (Esc $senha) + "',`n  'chave_resumo' => '" + (Esc $chave) + "',`n  'origens' => ['*'],`n];`n"
[IO.File]::WriteAllText((Join-Path $dest 'config.php'), $cfg, (New-Object Text.UTF8Encoding $false))
$senha = $null; $chave = $null; $cfg = $null
Write-Host 'Ficheiros prontos para enviar.'
exit 0
