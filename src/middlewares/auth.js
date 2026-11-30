import jwt from 'jsonwebtoken';
import { AppError } from '../errors/AppError.js';

export function autenticar(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Token ausente ou inválido', 401));
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'segredo_dev_loja_geek');
    req.usuario = payload;
    return next();
  } catch {
    return next(new AppError('Token ausente ou inválido', 401));
  }
}
