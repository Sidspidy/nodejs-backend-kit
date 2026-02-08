import express from "express";
import WebPaymentController from "../../controllers/web/web.payment.controller.js";
const router = express.Router();

router.post("/razorpay/initiate", WebPaymentController.initiateRazorpay);
router.post("/stripe/initiate", WebPaymentController.initiateStripe);
router.post("/verify", WebPaymentController.verify);

export default router;
