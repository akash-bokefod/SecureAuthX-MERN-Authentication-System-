import express from 'express';
import { allProducts } from '../controllers/products.controllers.js';
import { verifyToken } from '../middlewares/verifyToken.middleware.js';
const router=express.Router();

router.get("/",verifyToken,allProducts);

export default router;