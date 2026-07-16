import Order from "../models/Order.js";

export const dashboard = async (req, res) => {
  const orders = await Order.find();

  let revenue = 0;

  orders.forEach(o => {
    revenue += o.totalPrice;
  });

  res.json({
    totalOrders: orders.length,
    revenue
  });
};

// Dashboard Summary
export const dashboardSummary = async (req, res) => {};

// Sales Report
export const salesReport = async (req, res) => {};

// Profit Report
export const profitReport = async (req, res) => {};

// Monthly Sales
export const monthlySales = async (req, res) => {};

// Low Stock Products
export const lowStockProducts = async (req, res) => {};

// Top Customers
export const topCustomers = async (req, res) => {};
