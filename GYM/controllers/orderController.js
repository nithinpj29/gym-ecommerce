import Order from "../models/Order.js";
import Product from "../models/Product.js";

/*export const createOrder = async (req, res) => {
  const order = await Order.create(req.body);

  for (let item of order.items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { sold: item.qty }
    });
  }

  res.json(order);
};*/
// Create Order
export const createOrder = async (req, res) => {};

// Get User Orders
export const getMyOrders = async (req, res) => {};

// Get Order Details
export const getOrderById = async (req, res) => {};

// Cancel Order
export const cancelOrder = async (req, res) => {};

// Update Order Status (Admin)
export const updateOrderStatus = async (req, res) => {};

// Get All Orders (Admin)
export const getAllOrders = async (req, res) => {};
