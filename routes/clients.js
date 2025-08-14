import express from 'express';
import verifyToken from '../middleware/verifyToken.js';
import {
  getClients,
  createClient,
  getClientById,
  updateClient,
  deleteClient
} from '../controllers/clienteControllers.js';

const router = express.Router();

router.get('/', verifyToken, getClients);
router.post('/', verifyToken, createClient);
router.get('/:id', verifyToken, getClientById);
router.put('/:id', verifyToken, updateClient);
router.delete('/:id', verifyToken, deleteClient);

export default router;
