const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema(
  {
    customerId: { type: String, unique: true },
    name: { type: String, required: true, trim: true },
    contactPerson: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    billingAddress: { type: String, trim: true },
    billingTerms: { type: String, enum: ["net15", "net30", "net60"], default: "net30" },
    billingStatus: { type: String, enum: ["current", "overdue", "suspended"], default: "current" },
    isActive: { type: Boolean, default: true },
    notes: { type: String },
  },
  { timestamps: true }
);

CustomerSchema.pre("save", async function (next) {
  if (this.customerId) return next();
  const count = await mongoose.model("Customer").countDocuments();
  this.customerId = `C-${String(count + 1).padStart(3, "0")}`;
  next();
});

module.exports = mongoose.model("Customer", CustomerSchema);