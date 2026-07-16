import express from 'express';
const router = express.Router();
import {buyNow } from '../controllers/paymentController.js';


router.post("/buy-now",buyNow);


export default router