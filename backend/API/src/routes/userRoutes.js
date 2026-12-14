import { Router } from 'express';
import {
  createUserController,
  deleteUserController,
  listUsers,
  updateUserController,
} from '../controllers/userController.js';

const router = Router();

router.get('/', listUsers);
router.post('/', createUserController);
router.put('/:id', updateUserController);
router.delete('/:id', deleteUserController);

export default router;
