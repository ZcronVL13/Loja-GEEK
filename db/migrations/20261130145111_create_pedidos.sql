-- migrate:up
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

-- migrate:down
DROP TABLE IF EXISTS pedidos;
