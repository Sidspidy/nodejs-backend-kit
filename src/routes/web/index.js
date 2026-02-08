import express from "express";
import authRoutes from "./web.auth.routes.js";
import orderRoutes from "./web.order.routes.js";
import paymentRoutes from "./web.payment.routes.js";
import productRoutes from "./web.product.routes.js";
import userRoutes from "./web.user.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/orders", orderRoutes);
router.use("/payments", paymentRoutes);
router.use("/products", productRoutes);
router.use("/users", userRoutes);

export default router;
