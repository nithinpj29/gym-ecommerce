import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import multer from "multer";
import path from "path";
import connectDB from "./config/db.js";
//const productRoutes=require("./routes/productRoutes.js")
import productRoutes from "./routes/productRoutes.js";
import paymentRoute from "./routes/paymentRoutes.js"
import authRoute from "./routes/authRoutes.js"

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use('/uploads', express.static('uploads'));
app.use("/api/payment",paymentRoute);
/*eg*/
//app.use("/api", productRoutes);

app.use("/api/auth", authRoute);
app.use("/api/products", productRoutes);

//app.use("/api/orders", orderRoutes);
//app.use("/api/admin", adminRoutes);


app.listen(5000, () => console.log("Server running"));
