import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getFeaturedProducts
} from '../controllers/productController.js';
import { protect, seller } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(getProducts).post(protect, seller, createProduct);
router.get('/featured', getFeaturedProducts);
router.route('/:id').get(getProductById).put(protect, seller, updateProduct).delete(protect, seller, deleteProduct);
router.route('/:id/reviews').post(protect, createProductReview);

export default router;
