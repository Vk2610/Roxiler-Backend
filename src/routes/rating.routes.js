// Rating Routes

import express from 'express';
import RatingController from '../controllers/RatingController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, RatingController.createRating);
router.get('/:id', RatingController.getRating);
router.get('/store/:storeId', RatingController.getRatingsByStore);
router.put('/:id', authMiddleware, RatingController.updateRating);
router.delete('/:id', authMiddleware, RatingController.deleteRating);

export default router;
