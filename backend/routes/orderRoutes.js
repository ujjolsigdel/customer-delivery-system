const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, requireRole } = require("../middleware/authMiddleware");
const { log } = require("../utils/audit");

router.use(protect);

router.get("/", async (req, res) => {
  try {
    let query = {};
    if (req.user.role === "customer") query.customer = req.user.customerId;
    const orders = await Order.find(query)
      .populate("customer", "name customerId")
      .populate("items.product", "name")
      .populate("assignedSales", "name")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer", "name customerId email")
      .populate("items.product", "name type")
      .populate("assignedSales", "name");
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (req.user.role === "customer" && String(order.customer._id) !== String(req.user.customerId)) {
      return res.status(403).json({ message: "Access denied" });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", requireRole("admin", "sales"), async (req, res) => {
  try {
    const { customer, items, guarantee, notes, deliveryStatus, billingStatus } = req.body;
    const enrichedItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error(`Product ${item.product} not found`);
        return {
          ...item,
          basePrice: product.basePrice,
          productSnapshot: { name: product.name, basePrice: product.basePrice },
        };
      })
    );
    const order = await Order.create({
      customer, items: enrichedItems, guarantee, notes,
      deliveryStatus, billingStatus, assignedSales: req.user._id,
    });
    await log(req, `Created order ${order.orderId}`, "Order", order.orderId);
    res.status(201).json(await order.populate("customer", "name customerId"));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", requireRole("admin", "sales"), async (req, res) => {
  try {
    const before = await Order.findById(req.params.id);
    if (!before) return res.status(404).json({ message: "Order not found" });
    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate("customer", "name customerId")
      .populate("items.product", "name")
      .populate("assignedSales", "name");
    const changes = {};
    ["deliveryStatus", "billingStatus", "notes"].forEach((field) => {
      if (req.body[field] && String(before[field]) !== String(req.body[field])) {
        changes[field] = { from: before[field], to: req.body[field] };
      }
    });
    await log(req, `Updated order ${updated.orderId}`, "Order", updated.orderId, changes);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/:id/status", requireRole("admin", "sales"), async (req, res) => {
  try {
    const { deliveryStatus, billingStatus } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { ...(deliveryStatus && { deliveryStatus }), ...(billingStatus && { billingStatus }) },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    await log(req, `Status update on ${order.orderId}`, "Order", order.orderId, req.body);
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;