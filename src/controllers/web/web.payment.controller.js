import {
    createRazorpayOrder,
    createStripeSession,
    verifyRazorpaySignature,
} from "../../services/payment.service.js";
import { Response } from "../../utils/response.js";

const WebPaymentController = {
    initiateRazorpay: async (req, res) => {
        try {
            const { amount, currency } = req.body;
            const order = await createRazorpayOrder(amount, currency);
            return Response.success(res, "Razorpay order created", order);
        } catch (err) {
            return Response.errors(res, err);
        }
    },

    initiateStripe: async (req, res) => {
        try {
            const { amount, successUrl, cancelUrl } = req.body;
            const sessionUrl = await createStripeSession({
                amount,
                successUrl,
                cancelUrl,
            });
            return Response.success(res, "Stripe session created", { url: sessionUrl });
        } catch (err) {
            return Response.errors(res, err);
        }
    },

    verify: async (req, res) => {
        try {
            // Basic verification stub - enhance based on requirement
            const { signature, expectedSignature } = req.body;
            const isValid = verifyRazorpaySignature(signature, expectedSignature);
            if (isValid) {
                return Response.success(res, "Payment verified");
            }
            return Response.error(res, "Invalid signature", 400);
        } catch (err) {
            return Response.errors(res, err);
        }
    },
};

export default WebPaymentController;
