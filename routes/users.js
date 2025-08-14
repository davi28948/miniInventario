import express from 'express';
import { getUsers } from '../controllers/usersController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Proteger ruta con el middleware
router.get('/', authMiddleware, getUsers);

export default router;
