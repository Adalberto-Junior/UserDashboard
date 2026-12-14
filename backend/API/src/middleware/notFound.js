import AppError from '../utils/AppError.js';

export default function notFoundMiddleware(req, res, next) {
  next(new AppError(404, `Rota não encontrada: ${req.method} ${req.originalUrl}`));
}
