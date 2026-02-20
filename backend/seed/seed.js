import dotenv from "dotenv";
dotenv.config();

import connectDb from "../config/db.js";
import User from "../models/userModel.js";
import Product from "../models/productModel.js";
import bcrypt from "bcrypt";

const seed = async () => {
  await connectDb();

  // Clear old data
  await User.deleteMany();
  await Product.deleteMany();

  // Hash passwords
  const hashed1 = await bcrypt.hash("123456", 10);
  const hashed2 = await bcrypt.hash("654321", 10);

  // Create 2 users
  const user1 = await User.create({
    name: "Test User One",
    email: "test1@mail.com",
    password: hashed1,
  });

  const user2 = await User.create({
    name: "Test User Two",
    email: "test2@mail.com",
    password: hashed2,
  });

  // Create 10 products
  await Product.insertMany([
    { title: "Phone", price: 200, description: "Smart phone" },
    { title: "Laptop", price: 800, description: "Gaming laptop" },
    { title: "Headphones", price: 50, description: "Wireless" },
    { title: "Shoes", price: 70, description: "Running shoes" },
    { title: "Watch", price: 120, description: "Smart watch" },
    { title: "Camera", price: 400, description: "DSLR camera" },
    { title: "Bag", price: 40, description: "Travel bag" },
    { title: "Tablet", price: 300, description: "Android tablet" },
    { title: "Keyboard", price: 25, description: "Mechanical keyboard" },
    { title: "Mouse", price: 15, description: "Gaming mouse" }
  ]);

  console.log("Seed data for 2 users & 10 products inserted ✔");
  process.exit();
};

seed();
