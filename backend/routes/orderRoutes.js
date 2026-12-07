import { Router } from 'express';
import {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  importOrdersBatch,
} from '../controllers/orderController.js';
import { verifyFirebaseToken } from '../middleware/authMiddleware.js';

const router = Router();
router.use(verifyFirebaseToken);

router.get('/', getAllOrders);
router.post('/import', importOrdersBatch);
router.get('/:id', getOrderById);
router.patch('/:id/status', updateOrderStatus);

export default router;