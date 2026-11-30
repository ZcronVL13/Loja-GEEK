import db from "../database/connection.js";
import { AppError } from "../errors/AppError.js";

export function listarProdutos(req, res, next) {
  try {
    const rows = db.prepare("SELECT * FROM produtos").all();
    return res.status(200).json(rows);
  } catch (err) {
    return next(err);
  }
}

export function criarProduto(req, res, next) {
  try {
    const { nome, preco, estoque } = req.body;
    if (!nome || preco === undefined) {
      return next(new AppError("Nome e preço são obrigatórios", 400));
    }
    const qtdEstoque = estoque ?? 0;
    const info = db.prepare("INSERT INTO produtos (nome, preco, estoque, usuario_id) VALUES (?, ?, ?, ?)").run(nome, preco, qtdEstoque, req.usuario.id);
    const produto = db.prepare("SELECT * FROM produtos WHERE id = ?").get(info.lastInsertRowid);
    return res.status(201).json(produto);
  } catch (err) {
    return next(err);
  }
}
