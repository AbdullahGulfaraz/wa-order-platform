import { Router } from 'express';
import { getAllCustomers } from '../controllers/customerController.js';
import { verifyFirebaseToken } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', verifyFirebaseToken, getAllCustomers);

export default router;