import express from "express";
import AdminDashboardController from "../../controllers/admin/admin.dashboard.controller.js";
const router = express.Router();

router.get("/summary", AdminDashboardController.summary);

export default router;
