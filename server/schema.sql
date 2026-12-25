-- QuimiMoz: base de dados para o servidor (MySQL/MariaDB no My Cloud EX2 Ultra ou noutro alojamento).
-- Guarda apenas dados sem nome: um código aleatório por aparelho, o perfil escolar e os registos de uso.
CREATE TABLE IF NOT EXISTS dispositivos (
  id            CHAR(36)     NOT NULL PRIMARY KEY,
  escola        VARCHAR(160) NULL,
  tipo_escola   VARCHAR(20)  NULL,
  distrito      VARCHAR(80)  NULL,
  classes       VARCHAR(40)  NULL,
  experiencia   VARCHAR(40)  NULL,
  versao_app    VARCHAR(20)  NULL,
  criado_em     DATETIME     NOT NULL,
  ultima_sync   DATETIME     NOT NULL
) DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS eventos (
  id            BIGINT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
  evento_id     CHAR(36)     NOT NULL,
  dispositivo   CHAR(36)     NOT NULL,
  tipo          VARCHAR(20)  NOT NULL,   -- perfil, licao, simulacao, quiz
  unidade       VARCHAR(8)   NULL,
  item          VARCHAR(64)  NULL,
  pontos        SMALLINT     NULL,
  total         SMALLINT     NULL,
  ocorrido_em   DATETIME     NOT NULL,
  recebido_em   DATETIME     NOT NULL,
  UNIQUE KEY uq_evento (evento_id),
  KEY ix_disp (dispositivo),
  KEY ix_tipo (tipo, unidade, item)
) DEFAULT CHARSET=utf8mb4;
