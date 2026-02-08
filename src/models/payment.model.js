import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    provider: { type: String, enum: ["RAZORPAY", "STRIPE", "COD"] },
    paymentId: String,
    status: String,
    amount: Number,
    raw: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
