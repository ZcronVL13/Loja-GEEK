-- migrate:up
CREATE TABLE produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  preco REAL NOT NULL,
  estoque INTEGER NOT NULL,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id)
);

-- migrate:down
DROP TABLE produtos;