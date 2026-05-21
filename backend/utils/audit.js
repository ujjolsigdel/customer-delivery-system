const Audit = require("../models/Audit");

const log = async (req, action, entity, entityId, changes = null) => {
  try {
    await Audit.create({
      user: req.user?._id,
      userName: req.user?.name || "system",
      action,
      entity,
      entityId: String(entityId),
      changes,
    });
  } catch (err) {
    console.error("Audit log error:", err.message);
  }
};

module.exports = { log };