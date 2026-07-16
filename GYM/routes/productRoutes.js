// productRoutes.js

//const express = require('express');
//const router = express.Router();
import express from 'express';
const router = express.Router();
import { createProduct,getProducts,bestSelling,newArrivals,
  deleteOffer, addOffer,getProductsDetails ,getProductsByCategory} from '../controllers/productController.js';
import { upload } from '../middleware/multer.js';

import { addToCart } from "../controllers/cartController.js";
import { protect } from "../middleware/auth.js";

/*



*/
router.post("/create",upload.array("images", 5), createProduct);

/*router.get('/', (req, res) => {
  try{

 res.status(200).json({message: "Successfully works", status: 200})

  }catch(err){

res.status(500).send('Something went wrong!');
  }
 
});-*/
// routes/banner.js
router.get("/banners", async (req, res) => {
  const banners = [
    {
      _id: 1,
      title: "50% OFF Pre-Workout",
      description: "Boost your performance with elite formula",
      image: "https://images.pexels.com/photos/17227607/pexels-photo-17227607.jpeg",
    },
    {
      _id: 2,
      title: "Flat 30% OFF Gym Wear",
      description: "Premium apparel for peak training",
      image: "https://images.pexels.com/photos/12250460/pexels-photo-12250460.jpeg",
    },
  ];

  res.json(banners);
});

router.get("/get",getProducts);
router.get("/:id",getProductsDetails);
router.get("/best", bestSelling);
router.get("/new", newArrivals);
router.put("/offer/:id", addOffer);
router.delete("/offer/:id", deleteOffer);
router.get(
"/category/:category",
getProductsByCategory
);

router.post("/cart",  addToCart);

/*router.get("/cart", protect, getCart);

router.post("/wishlist", protect, addWishlist);

router.post("/orders", protect, createOrder);

router.get("/profile", protect, getProfile);*/




export default router