import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js";
connectDb();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const app=express();

app.use(cors())
app.use(express.json())

app.use("/auth",authRoutes);
app.use("/products", productRoutes);

const PORT = process.env.PORT || 5000
app.listen(PORT, () => 
    console.log("Server running on port", PORT)
);