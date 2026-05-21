const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    productId: { type: String, unique: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    basePrice: { type: Number, required: true, min: 0 },
    type: { type: String, enum: ["Product", "Service"], required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

ProductSchema.pre("save", async function (next) {
  if (this.productId) return next();
  const count = await mongoose.model("Product").countDocuments();
  this.productId = `P-${String(count + 1).padStart(3, "0")}`;
  next();
});

module.exports = mongoose.model("Product", ProductSchema);