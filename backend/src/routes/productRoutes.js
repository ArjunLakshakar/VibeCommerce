import express from "express";
import Product from "../models/Product.js";
import fetch from "node-fetch";

const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    if (process.env.USE_FAKESTORE === "true" && process.env.FAKESTORE_URL) {
      const r = await fetch(process.env.FAKESTORE_URL);
      const data = await r.json();
      // Normalize to our schema
      const mapped = data.map((d) => ({
        _id: d.id?.toString(),
        name: d.title || d.name,
        price: Math.round((d.price || 0) * 100), 
        image: d.image || "https://picsum.photos/seed/fs/400/300",
        description: d.description || "Product"
      }));
      return res.json(mapped.slice(0, 10));
    }

    const products = await Product.find({}).sort({ createdAt: 1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
});

export default router;
