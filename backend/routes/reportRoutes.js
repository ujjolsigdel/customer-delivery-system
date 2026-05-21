const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Customer = require("../models/Customer");
const Audit = require("../models/Audit");
const { protect, requireRole } = require("../middleware/authMiddleware");

router.use(protect, requireRole("admin", "sales"));

router.get("/summary", async (req, res) => {
  try {
    const { from, to } = req.query;
    const dateFilter = {};
    if (from) dateFilter.$gte = new Date(from);
    if (to) dateFilter.$lte = new Date(to);
    const orderFilter = Object.keys(dateFilter).length ? { orderDate: dateFilter } : {};

    const [orders, activeCustomers, activeGuarantees] = await Promise.all([
      Order.find(orderFilter),
      Customer.countDocuments({ isActive: true }),
      Order.countDocuments({ "guarantee.endDate": { $gte: new Date() } }),
    ]);

    const totalRevenue = orders.reduce((s, o) => s + (o.totalPrice || 0), 0);
    const byMonth = {};
    orders.forEach((o) => {
      const key = new Date(o.orderDate).toISOString().slice(0, 7);
      byMonth[key] = (byMonth[key] || 0) + (o.totalPrice || 0);
    });

    res.json({ totalOrders: orders.length, totalRevenue, activeCustomers, activeGuarantees, byMonth });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/audit", requireRole("admin"), async (req, res) => {
  try {
    const logs = await Audit.find().sort({ createdAt: -1 }).limit(200);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;