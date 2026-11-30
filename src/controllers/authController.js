import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../database/connection.js";
import { AppError } from "../errors/AppError.js";

const SECRET = process.env.JWT_SECRET || "segredo_dev_loja_geek";

export function registrar(req, res, next) {
  try {
    const { nome, email, senha } = req.body;
    if (!nome || !email || !senha) return next(new AppError("Dados obrigatórios ausentes", 400));
    if (db.prepare("SELECT id FROM usuarios WHERE email = ?").get(email)) {
      return next(new AppError("Email já cadastrado", 400));
    }
    const hash = bcrypt.hashSync(senha, 10);
    const info = db.prepare("INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)").run(nome, email, hash);
    const usuario = db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(info.lastInsertRowid);
    return res.status(201).json(usuario);
  } catch (err) {
    return next(err);
  }
}

export function login(req, res, next) {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) return next(new AppError("Email e senha são obrigatórios", 400));
    const usuario = db.prepare("SELECT * FROM usuarios WHERE email = ?").get(email);
    if (!usuario || !bcrypt.compareSync(senha, usuario.senha_hash)) {
      return next(new AppError("Credenciais inválidas", 401));
    }
    const token = jwt.sign({ id: usuario.id, email: usuario.email }, SECRET, { expiresIn: "24h" });
    return res.status(200).json({ token });
  } catch (err) {
    return next(err);
  }
}
