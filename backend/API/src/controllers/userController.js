import { createUser, deleteUser, getUsers, updateUser } from '../services/userService.js';
import { validateUserPayload } from '../validators/userValidator.js';

export async function listUsers(req, res, next) {
  try {
    const users = await getUsers(req.query || {});
    return res.status(200).json(users);
  } catch (error) {
    return next(error);
  }
}

export async function createUserController(req, res, next) {
  try {
    const payload = validateUserPayload(req.body, 'create');
    const user = await createUser(payload);
    return res.status(201).json(user);
  } catch (error) {
    return next(error);
  }
}

export async function updateUserController(req, res, next) {
  try {
    const payload = validateUserPayload(req.body, 'update');
    const user = await updateUser(req.params.id, payload);
    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

export async function deleteUserController(req, res, next) {
  try {
    const user = await deleteUser(req.params.id);
    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}
