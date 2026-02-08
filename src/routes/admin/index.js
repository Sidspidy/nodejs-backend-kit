import express from "express";
import authRoutes from "./admin.auth.routes.js";
import userRoutes from "./admin.user.routes.js";
import productRoutes from "./admin.product.routes.js";
import orderRoutes from "./admin.order.routes.js";
import dashboardRoutes from "./admin.dashboard.routes.js";
import reportRoutes from "./admin.report.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/reports", reportRoutes);

export default router;
