import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  description: String,
  image: [String],
  stock: Number,

  offer: {
    discount: Number,
    startDate: Date,
    endDate: Date
  },

  sold: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
