require("dotenv").config({ path: require("path").join(__dirname, "../.env") });

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/User");
const Customer = require("../models/Customer");
const Product = require("../models/Product");
const Order = require("../models/Order");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected ✅");

  // Clear old data
  await Promise.all([
    User.deleteMany(),
    Customer.deleteMany(),
    Product.deleteMany(),
    Order.deleteMany(),
  ]);

  console.log("Cleared old data");

  // Customers
  const customers = await Customer.insertMany([
    {
      customerId: "C-001",
      name: "Acme Oy",
      contactPerson: "Tiina Laine",
      email: "tiina@acme.fi",
      phone: "+358 40 111 2222",
      billingTerms: "net30",
    },
    {
      customerId: "C-002",
      name: "Novatech Ltd",
      contactPerson: "James Brown",
      email: "james@novatech.com",
      phone: "+44 20 7946 0123",
      billingTerms: "net60",
    },
    {
      customerId: "C-003",
      name: "Polaris Group",
      contactPerson: "Sara Niemi",
      email: "sara@polaris.fi",
      phone: "+358 50 333 4444",
      billingTerms: "net30",
    },
    {
      customerId: "C-004",
      name: "Helmi Corp",
      contactPerson: "Olga Mäki",
      email: "olga@helmi.fi",
      phone: "+358 45 555 6666",
      billingTerms: "net30",
    },
  ]);

  // Products
  const products = await Product.insertMany([
    {
      productId: "P-001",
      name: "Enterprise License",
      description: "Full platform license",
      basePrice: 4500,
      type: "Product",
      isActive: true,
    },
    {
      productId: "P-002",
      name: "Support Package Pro",
      description: "Priority support SLA",
      basePrice: 1200,
      type: "Service",
      isActive: true,
    },
    {
      productId: "P-003",
      name: "Hardware Module",
      description: "IoT sensor unit",
      basePrice: 800,
      type: "Product",
      isActive: true,
    },
    {
      productId: "P-004",
      name: "Consulting Service",
      description: "On-site consulting day",
      basePrice: 950,
      type: "Service",
      isActive: true,
    },
    {
      productId: "P-005",
      name: "Basic License",
      description: "Entry-level platform",
      basePrice: 1800,
      type: "Product",
      isActive: false,
    },
  ]);

  // 🔐 HASH PASSWORDS
  const adminPassword = await bcrypt.hash("Admin1234!", 10);
  const salesPassword = await bcrypt.hash("Sales1234!", 10);
  const acmePassword = await bcrypt.hash("Acme1234!", 10);
  const novaPassword = await bcrypt.hash("Nova1234!", 10);

  // Users
  const [adminUser, salesUser] = await User.insertMany([
    {
      name: "Anna Korhonen",
      email: "admin@deliverflow.com",
      password: adminPassword,
      role: "admin",
    },
    {
      name: "Mikael Virtanen",
      email: "sales@deliverflow.com",
      password: salesPassword,
      role: "sales",
    },
  ]);

  await User.insertMany([
    {
      name: "Tiina Laine",
      email: "tiina@acme.fi",
      password: acmePassword,
      role: "customer",
      customerId: customers[0]._id,
    },
    {
      name: "James Brown",
      email: "james@novatech.com",
      password: novaPassword,
      role: "customer",
      customerId: customers[1]._id,
    },
  ]);

  // Orders helpers
  const now = new Date();
  const daysAgo = (n) => new Date(now - n * 86400000);
  const addDays = (d, n) => new Date(new Date(d).getTime() + n * 86400000);

  const p = products;
  const c = customers;

  // Orders
  await Order.insertMany([
    {
      orderId: "ORD-001",
      customer: c[0]._id,
      items: [
        {
          product: p[0]._id,
          productSnapshot: { name: p[0].name, basePrice: 4500 },
          quantity: 2,
          basePrice: 4500,
          finalPrice: 4200,
        },
      ],
      totalPrice: 8400,
      orderDate: daysAgo(24),
      deliveryStatus: "delivered",
      billingStatus: "invoiced",
      assignedSales: salesUser._id,
    },
    {
      orderId: "ORD-002",
      customer: c[1]._id,
      items: [
        {
          product: p[1]._id,
          productSnapshot: { name: p[1].name, basePrice: 1200 },
          quantity: 1,
          basePrice: 1200,
          finalPrice: 1200,
        },
      ],
      totalPrice: 1200,
      orderDate: daysAgo(16),
      deliveryStatus: "in transit",
      billingStatus: "pending",
      assignedSales: salesUser._id,
    },
  ]);

  console.log("\n--- Done! Login credentials ---");
  console.log("Admin:    admin@deliverflow.com  /  Admin1234!");
  console.log("Sales:    sales@deliverflow.com  /  Sales1234!");
  console.log("Customer: tiina@acme.fi          /  Acme1234!");
  console.log("Customer: james@novatech.com     /  Nova1234!");

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});