import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = express.Router();
const MOCK_USER = "demo-user";

const formatCart = async (cart) => {
  await cart.populate("items.product");

  const items = cart.items.map((it) => ({
    id: it._id, 
    product: {
      id: it.product._id,
      name: it.product.name,
      price: it.product.price,
      image: it.product.image,
    },
    qty: it.qty,
    lineTotal: it.qty * it.product.price,
  }));

  const total = items.reduce((sum, i) => sum + i.lineTotal, 0);
  return { items, total };
};


const ensureCart = async () => {
  let cart = await Cart.findOne({ userId: MOCK_USER });
  if (!cart) cart = await Cart.create({ userId: MOCK_USER, items: [] });
  return cart;
};

//  GET /api/cart → fetch current cart
router.get("/", async (_req, res, next) => {
  try {
    const cart = await ensureCart();
    res.json(await formatCart(cart));
  } catch (err) {
    next(err);
  }
});

//  POST /api/cart → add a product to cart
router.post("/", async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty || qty < 1)
      return res
        .status(400)
        .json({ message: "productId and qty (>=1) are required" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const cart = await ensureCart();

    const existing = cart.items.find(
      (it) => it.product.toString() === productId
    );
    if (existing) existing.qty += qty;
    else cart.items.push({ product: productId, qty });

    await cart.save();
    res.status(201).json(await formatCart(cart)); 
  } catch (err) {
    next(err);
  }
});

//  PATCH /api/cart/:id → update quantity
router.patch("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;

    if (typeof qty !== "number" || qty < 1)
      return res.status(400).json({ message: "qty must be >= 1" });

    const cart = await ensureCart();
    const item = cart.items.id(id); // ✅ simpler and reliable
    if (!item) return res.status(404).json({ message: "Cart item not found" });

    item.qty = qty;
    await cart.save();
    res.json(await formatCart(cart));
  } catch (err) {
    next(err);
  }
});

// DELETE /api/cart/:id → remove item
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const cart = await ensureCart();

    const item = cart.items.id(id);
    if (!item) return res.status(404).json({ message: "Cart item not found" });

    item.deleteOne(); // remove this item
    await cart.save();

    res.json(await formatCart(cart));
  } catch (err) {
    next(err);
  }
});

export default router;
