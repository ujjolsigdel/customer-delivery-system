const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  productSnapshot: { name: String, basePrice: Number },
  quantity: { type: Number, required: true, min: 1 },
  basePrice: { type: Number, required: true },
  finalPrice: { type: Number, required: true },
});

const GuaranteeSchema = new mongoose.Schema({
  startDate: { type: Date },
  endDate: { type: Date },
  lengthMonths: { type: Number, default: 12 },
  supportPackageType: { type: String, enum: ["None", "Basic", "Pro", "Enterprise"], default: "None" },
  supportSubscriptionStart: { type: Date },
  supportSubscriptionEnd: { type: Date },
  supportLevel: { type: String, enum: ["Standard", "Priority", "Dedicated"], default: "Standard" },
});

const OrderSchema = new mongoose.Schema(
  {
    orderId: { type: String, unique: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    items: [OrderItemSchema],
    totalPrice: { type: Number },
    orderDate: { type: Date, default: Date.now },
    deliveryStatus: {
      type: String,
      enum: ["processing", "in transit", "delivered", "cancelled"],
      default: "processing",
    },
    billingStatus: {
      type: String,
      enum: ["pending", "invoiced", "paid", "overdue"],
      default: "pending",
    },
    assignedSales: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    guarantee: { type: GuaranteeSchema, default: () => ({}) },
    notes: { type: String },
  },
  { timestamps: true }
);

OrderSchema.pre("save", async function (next) {
  if (!this.orderId) {
    const count = await mongoose.model("Order").countDocuments();
    this.orderId = `ORD-${String(count + 1).padStart(3, "0")}`;
  }
  this.totalPrice = this.items.reduce((sum, i) => sum + i.finalPrice * i.quantity, 0);
  next();
});

module.exports = mongoose.model("Order", OrderSchema);