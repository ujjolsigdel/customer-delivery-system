const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { protect, requireRole } = require("../middleware/authMiddleware");
const { log } = require("../utils/audit");

router.use(protect);

router.get("/", async (req, res) => {
  try {
    const filter = req.query.all === "true" ? {} : { isActive: true };
    const products = await Product.find(filter).sort({ name: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", requireRole("admin"), async (req, res) => {
  try {
    const product = await Product.create(req.body);
    await log(req, `Created product ${product.productId}`, "Product", product.productId);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", requireRole("admin"), async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    await log(req, `Updated product ${product.productId}`, "Product", product.productId);
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/:id/deactivate", requireRole("admin"), async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    await log(req, `Deactivated product ${product.productId}`, "Product", product.productId);
    res.json({ message: "Product deactivated", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;