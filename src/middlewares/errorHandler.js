import { AppError } from '../errors/AppError.js';

export function errorHandler(err, req, res, next) {
if (err instanceof AppError) {
return res.status(err.statusCode).json({ erro: err.message });
}

console.error(err);
return res.status(500).json({ erro: 'Erro interno do servidor' });
}
