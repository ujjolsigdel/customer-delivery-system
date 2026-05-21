const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");
const User = require("../models/User");
const { protect, requireRole } = require("../middleware/authMiddleware");
const { log } = require("../utils/audit");

router.use(protect);

router.get("/", requireRole("admin", "sales"), async (req, res) => {
  try {
    const filter = req.query.inactive === "true" ? {} : { isActive: true };
    const customers = await Customer.find(filter).sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", requireRole("admin", "sales"), async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", requireRole("admin", "sales"), async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    await log(req, `Created customer ${customer.customerId}`, "Customer", customer.customerId);
    res.status(201).json(customer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", requireRole("admin", "sales"), async (req, res) => {
  try {
    const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Customer not found" });
    await log(req, `Updated customer ${updated.customerId}`, "Customer", updated.customerId);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/:id/deactivate", requireRole("admin"), async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    await User.updateMany({ customerId: customer._id }, { isActive: false });
    await log(req, `Deactivated customer ${customer.customerId}`, "Customer", customer.customerId);
    res.json({ message: "Customer deactivated", customer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/:id/reactivate", requireRole("admin"), async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, { isActive: true }, { new: true });
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    await User.updateMany({ customerId: customer._id }, { isActive: true });
    await log(req, `Reactivated customer ${customer.customerId}`, "Customer", customer.customerId);
    res.json({ message: "Customer reactivated", customer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;