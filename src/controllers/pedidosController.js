import db from "../database/connection.js";
import { AppError } from "../errors/AppError.js";

export function listarPedidos(req, res, next) {
  try {
    const rows = db.prepare("SELECT * FROM pedidos WHERE usuario_id = ?").all(req.usuario.id);
    return res.status(200).json(rows);
  } catch (err) {
    return next(err);
  }
}

export function criarPedido(req, res, next) {
  try {
    const { produto_id, quantidade } = req.body;
    const qtd = Number(quantidade ?? 1);
    if (!produto_id || !Number.isInteger(qtd) || qtd <= 0) {
      return next(new AppError("produto_id e quantidade válida são obrigatórios", 400));
    }
    const produto = db.prepare("SELECT id, preco FROM produtos WHERE id = ?").get(produto_id);
    if (!produto) {
      return next(new AppError("Produto não encontrado", 404));
    }
    const valorTotal = Number(produto.preco) * qtd;
    const info = db.prepare("INSERT INTO pedidos (usuario_id, produto_id, quantidade, valor_total) VALUES (?, ?, ?, ?)").run(req.usuario.id, produto.id, qtd, valorTotal);
    const pedido = db.prepare("SELECT * FROM pedidos WHERE id = ?").get(info.lastInsertRowid);
    return res.status(201).json(pedido);
  } catch (err) {
    return next(err);
  }
}
