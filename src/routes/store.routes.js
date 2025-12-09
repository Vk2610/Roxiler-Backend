import express from "express";
import StoreController from "../controllers/StoreController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: list stores
router.get("/", StoreController.getAllStores);

// Protected examples (create/update/delete) - uncomment when needed
// router.post('/', authMiddleware, StoreController.createStore);
// router.get('/:id', StoreController.getStore);
// router.put('/:id', authMiddleware, StoreController.updateStore);
// router.delete('/:id', authMiddleware, StoreController.deleteStore);

export default router;
