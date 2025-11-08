import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();
const MOCK_USER = "demo-user";

router.post("/", async (req, res, next) => {
  try {
    const { name, email } = req.body || {};
    if (!name || !email) {
      return res.status(400).json({ message: "name and email are required" });
    }

    let cart = await Cart.findOne({ userId: MOCK_USER }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const total = cart.items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
    const receipt = {
      orderId: `ORD-${Date.now()}`,
      name,
      email,
      items: cart.items.map((it) => ({
        productId: it.product._id,
        name: it.product.name,
        qty: it.qty,
        price: it.product.price,
        lineTotal: it.product.price * it.qty
      })),
      total,
      timestamp: new Date().toISOString()
    };

    cart.items = [];
    await cart.save();

    res.status(201).json({ receipt });
  } catch (err) {
    next(err);
  }
});

export default router;
