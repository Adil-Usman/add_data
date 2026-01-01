import express from 'express';
import {
  createOrder,
  getOrderById,
  getUserOrders,
  updateOrderToPaid,
  updateOrderStatus,
  getSellerOrders
} from '../controllers/orderController.js';
import { protect, seller } from '../middleware/auth.js';

const router = express.Router();

router.route('/').post(protect, createOrder).get(protect, getUserOrders);
router.get('/seller', protect, seller, getSellerOrders);
router.route('/:id').get(protect, getOrderById);
router.route('/:id/pay').put(protect, updateOrderToPaid);
router.route('/:id/status').put(protect, seller, updateOrderStatus);

export default router;
