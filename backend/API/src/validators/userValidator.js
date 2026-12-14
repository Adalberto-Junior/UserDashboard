import AppError from '../utils/AppError.js';

export function validateUserPayload(data, operation = 'create') {
  if (!data || typeof data !== 'object') {
    throw new AppError(400, 'Dados do usuário são obrigatórios.');
  }

  const { name, email, phone, age } = data;

  if (!name || typeof name !== 'string' || !name.trim()) {
    throw new AppError(400, 'Nome é obrigatório.');
  }

  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError(400, 'E-mail inválido.');
  }

  if (phone !== undefined && phone !== null && (typeof phone !== 'string' || !phone.trim())) {
    throw new AppError(400, 'Telefone inválido.');
  }

  if (age !== undefined && age !== null) {
    const parsedAge = Number(age);
    if (!Number.isInteger(parsedAge) || parsedAge < 0 || parsedAge > 150) {
      throw new AppError(400, 'Idade deve ser um número inteiro entre 0 e 150.');
    }
  }

  if (operation === 'update' && !data.id && !data.userId) {
    return;
  }

  return {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : null,
    age: age === undefined || age === null ? null : Number(age),
  };
}
