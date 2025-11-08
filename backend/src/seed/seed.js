import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

dotenv.config();

const products = [
  { name: "Wireless Headphones", price: 1999, image: "https://images.pexels.com/photos/6686448/pexels-photo-6686448.jpeg", description: "Comfortable over-ear headphones." },
  { name: "Smart Watch", price: 3499, image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg", description: "Track your fitness and notifications." },
  { name: "Bluetooth Speaker", price: 1299, image: "https://images.pexels.com/photos/29617989/pexels-photo-29617989.jpeg", description: "Portable speaker with deep bass." },
  { name: "Gaming Mouse", price: 799, image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg", description: "High DPI, ergonomic design." },
  { name: "Mechanical Keyboard", price: 2499, image: "https://images.pexels.com/photos/4792732/pexels-photo-4792732.jpeg", description: "Tactile switches, RGB backlight." },
  { name: "USB-C Charger", price: 599, image: "https://images.pexels.com/photos/4865059/pexels-photo-4865059.jpeg", description: "Fast charging 30W adapter." },
  { name: "Laptop Stand", price: 999, image: "https://images.pexels.com/photos/34502061/pexels-photo-34502061.jpeg", description: "Aluminum adjustable stand." },
  { name: "HD Webcam", price: 1799, image: "https://images.pexels.com/photos/27662922/pexels-photo-27662922.jpeg", description: "1080p with built-in mic." }
];

const run = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Seeded products.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
