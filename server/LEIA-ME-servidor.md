# Servidor do QuimiMoz (PHP + MySQL)

O aplicativo funciona sem servidor. O servidor só serve para juntar, num sítio, o progresso dos vários aparelhos (para o investigador ver quantas lições foram abertas, que simulações foram usadas e as médias dos quizzes). Não recebe nomes: cada aparelho é identificado por um código aleatório.

## Ficheiros

```
schema.sql                 cria as tabelas «dispositivos» e «eventos»
api/config.exemplo.php     copiar para api/config.php e preencher
api/health.php             teste: responde {"ok":true}
api/sync.php               recebe os dados do aplicativo (POST)
api/resumo.php             resumo para o investigador: resumo.php?chave=...
```

Funciona em PHP 7.0 ou mais recente, com MySQL ou MariaDB.

## No My Cloud EX2 Ultra

1. Na App Store do painel, instale o **phpMyAdmin**. Abra-o e confirme que entra na base de dados. Se não houver servidor MySQL activo, instale também uma aplicação que o traga (por exemplo, o WordPress ou o Joomla da mesma loja).
2. No phpMyAdmin, crie a base de dados `quimimoz` e um utilizador só para ela. No separador *Importar*, carregue o `schema.sql`.
3. Copie `api/config.exemplo.php` para `api/config.php` e ponha o utilizador, a senha e uma chave longa para o resumo.
4. Ponha a pasta `api` num sítio servido pelo servidor web do NAS. Isto obriga a activar o SSH (*Configurações > Rede*) e depende da versão do sistema do NAS, por isso convém fazer este passo com calma e testar no fim.
5. No navegador do computador, abra `http://IP-DO-NAS/caminho/api/health.php`. Deve aparecer `"ok":true` e `"bd":true`.
6. No aplicativo, em *Definições > Sincronização*, escreva `http://IP-DO-NAS/caminho/api`, toque em *Testar ligação* e depois em *Sincronizar agora*.

Assim, os aparelhos ligados à rede de casa sincronizam com o NAS. Para os professores sincronizarem de outras cidades, o NAS teria de estar acessível pela internet. Com a Starlink isso exige um túnel, porque o router não faz reencaminhamento de portas. A alternativa mais simples é pôr a mesma pasta `api` e o `schema.sql` num alojamento PHP + MySQL; o aplicativo não muda, só o endereço.

## Segurança

- Mantenha o sistema do NAS actualizado e uma senha forte no painel.
- Não exponha o painel de administração do NAS à internet.
- Guarde o `config.php` fora de partilhas públicas.

## Instalação feita no My Cloud EX2 Ultra (25/12/2026)

- Sistema: My Cloud OS 5, firmware 5.33.103; MariaDB 10.5.19 (só aceita ligações do próprio NAS); PHP 7.4.33.
- phpMyAdmin instalado pela App Store: `http://192.168.1.92/phpMyAdmin/`
- Base de dados `quimimoz` com as tabelas `dispositivos` e `eventos`; utilizador `quimimoz`@`localhost` só com SELECT, INSERT e UPDATE.
- API em `/mnt/HD/HD_a2/Nas_Prog/phpMyAdmin/phpMyAdmin/quimimoz-api/`, servida em `http://192.168.1.92/phpMyAdmin/quimimoz-api/`. Fica no disco, por isso resiste a reinícios; se o phpMyAdmin for desinstalado, a pasta desaparece e é preciso voltar a correr o `instalar_api.bat`.
- No aplicativo: *Definições > Sincronização*, endereço `http://192.168.1.92/phpMyAdmin/quimimoz-api`.
- Resumo para o investigador: `http://192.168.1.92/phpMyAdmin/quimimoz-api/resumo.php?chave=A-SUA-CHAVE`.
- Para actualizar a API: substituir os ficheiros em `api/` e correr `ferramentas/instalar_api.bat` (pede a senha da base, a chave e a senha do SSH).

Pendentes de segurança: pôr senha ao utilizador `root` do MariaDB no phpMyAdmin; desligar o SSH quando não estiver a ser usado; reservar no router o IP 192.168.1.92 para o NAS, porque o NAS recebe o endereço por DHCP e ele pode mudar.
