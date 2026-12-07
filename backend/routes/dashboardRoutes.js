import { Router } from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { verifyFirebaseToken } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/stats', verifyFirebaseToken, getDashboardStats);

export default router;