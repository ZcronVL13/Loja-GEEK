CREATE TABLE "schema_migrations" (version varchar(128) primary key);
CREATE TABLE usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL
);
CREATE TABLE produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  preco REAL NOT NULL,
  estoque INTEGER NOT NULL,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id)
);
CREATE TABLE pedidos (
id INTEGER PRIMARY KEY AUTOINCREMENT,
usuario_id INTEGER NOT NULL,
produto_id INTEGER NOT NULL,
quantidade INTEGER NOT NULL DEFAULT 1,
valor_total REAL NOT NULL,
estado TEXT NOT NULL DEFAULT 'pendente',
criado_em TEXT NOT NULL DEFAULT (datetime('now')),
FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
FOREIGN KEY (produto_id) REFERENCES produtos(id)
);
-- Dbmate schema migrations
INSERT INTO "schema_migrations" (version) VALUES
  ('20261126190857'),
  ('20261126192315'),
  ('20261130145111');
