import express from "express";
import adminRoutes from "./admin/index.js";
import webRoutes from "./web/index.js";
import sharedRoutes from "./shared/index.js";

const router = express.Router();

router.use("/admin", adminRoutes);
router.use("/web", webRoutes);
router.use("/shared", sharedRoutes);

export default router;
