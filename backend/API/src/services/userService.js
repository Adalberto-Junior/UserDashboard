import pool, { inMemoryUsers } from '../config/database.js';
import AppError from '../utils/AppError.js';

export async function getUsers(filters = {}) {
  if (process.env.NODE_ENV === 'test') {
    const { name = '', email = '', phone = '', age = '' } = filters;
    return inMemoryUsers.filter((user) => {
      const matchesName = !name || user.name.toLowerCase().includes(String(name).toLowerCase());
      const matchesEmail = !email || user.email.toLowerCase().includes(String(email).toLowerCase());
      const matchesPhone = !phone || (user.phone || '').toLowerCase().includes(String(phone).toLowerCase());
      const matchesAge = !age || String(user.age || '').includes(String(age));
      return matchesName && matchesEmail && matchesPhone && matchesAge;
    });
  }

  const { name = '', email = '', phone = '', age = '' } = filters;
  const query = `
    SELECT *
    FROM users
    WHERE ($1 = '' OR name ILIKE $1)
      AND ($2 = '' OR email ILIKE $2)
      AND ($3 = '' OR phone ILIKE $3)
      AND ($4 = '' OR age::text ILIKE $4)
    ORDER BY id ASC
  `;

  const values = [`%${name}%`, `%${email}%`, `%${phone}%`, `%${age}%`];
  const result = await pool.query(query, values);
  return result.rows;
}

export async function createUser(input) {
  if (process.env.NODE_ENV === 'test') {
    const exists = inMemoryUsers.some((user) => user.email === input.email);
    if (exists) {
      throw new AppError(409, 'Usuário com este e-mail já existe.');
    }

    const created = { id: inMemoryUsers.length + 1, ...input };
    inMemoryUsers.push(created);
    return created;
  }

  const query = `
    INSERT INTO users (name, email, phone, age)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const values = [input.name, input.email, input.phone, input.age];
  try {
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    if (error.code === '23505') {
      throw new AppError(409, 'Usuário com este e-mail já existe.');
    }
    throw error;
  }
}

export async function updateUser(id, input) {
  if (process.env.NODE_ENV === 'test') {
    const index = inMemoryUsers.findIndex((user) => String(user.id) === String(id));
    if (index === -1) {
      throw new AppError(404, 'Usuário não encontrado.');
    }

    inMemoryUsers[index] = { ...inMemoryUsers[index], ...input };
    return inMemoryUsers[index];
  }

  const query = `
    UPDATE users
    SET name = $1, email = $2, phone = $3, age = $4
    WHERE id = $5
    RETURNING *
  `;

  const values = [input.name, input.email, input.phone, input.age, id];
  const result = await pool.query(query, values);

  if (result.rowCount === 0) {
    throw new AppError(404, 'Usuário não encontrado.');
  }

  return result.rows[0];
}

export async function deleteUser(id) {
  if (process.env.NODE_ENV === 'test') {
    const index = inMemoryUsers.findIndex((user) => String(user.id) === String(id));
    if (index === -1) {
      throw new AppError(404, 'Usuário não encontrado.');
    }

    const [deleted] = inMemoryUsers.splice(index, 1);
    return deleted;
  }

  const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);

  if (result.rowCount === 0) {
    throw new AppError(404, 'Usuário não encontrado.');
  }

  return result.rows[0];
}
