import Razorpay from "razorpay";
import Stripe from "stripe";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createRazorpayOrder = async (amount, currency = "INR") => {
  return razorpay.orders.create({ amount: amount * 100, currency });
};

export const verifyRazorpaySignature = (signature, expectedSignature) => {
  return signature === expectedSignature; // Add crypto verify in production
};

export const createStripeSession = async ({
  amount,
  successUrl,
  cancelUrl,
}) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: "Order" },
          unit_amount: amount * 100,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: successUrl,
    cancel_url: cancelUrl,
  });
  return session.url;
};
