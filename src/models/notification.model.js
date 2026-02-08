import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: String,
    message: String,
    type: { type: String, enum: ["EMAIL", "SMS", "PUSH"] },
    isRead: { type: Boolean, default: false },
    meta: mongoose.Schema.Types.Mixed,
    category: { type: String }, // e.g., ORDER, PROMOTION
    actionUrl: { type: String }, // where notification leads
  },
  { timestamps: true }
);

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;
