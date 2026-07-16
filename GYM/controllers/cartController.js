import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// Add Product to Cart
export const addToCart = async (req, res) => {
 
  try {
    const userId = req.user?.user; // Comes from JWT middleware
    const { productId, quantity,user } = req.body;
    console.log(productId,quantity,user)

    // Validation
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    // Check Product Exists
    const product = await Product.findById(productId);
 console.log("hhh")
    if (!product) {
       console.log("p")
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check if product already exists in cart
    const existingCart = await Cart.findOne({
      user: user,
      product: productId,
    });
 console.log("dd")
    if (existingCart) {
       console.log("rr")
      existingCart.quantity += quantity || 1;

      await existingCart.save();

      return res.status(200).json({
        success: true,
        message: "Cart updated successfully",
        cart: existingCart,
      });
    }
 console.log("www",productId, quantity,user)
    // Create New Cart Item
    const cart = await Cart.create({
      user: user,
      product: productId,
      quantity: quantity || 1,
    });
 console.log("aaa")
    return res.status(201).json({
      success: true,
      message: "Product added to cart",
      cart:cart
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Cart
export const getCart = async (req, res) => {};

// Update Quantity
export const updateCartQuantity = async (req, res) => {};

// Remove Item
export const removeCartItem = async (req, res) => {};

// Clear Cart
export const clearCart = async (req, res) => {};