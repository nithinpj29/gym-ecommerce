import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      qty: Number
    }
  ],

  totalPrice: Number,

  address: {
    fullAddress: String,
    phone: String,
    city: String
  },

  isPaid: Boolean,
  status: { type: String, default: "Pending" }

}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
