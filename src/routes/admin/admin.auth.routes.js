import express from "express";
import { AdminAuthController } from "../../controllers/admin/admin.auth.controller.js";
const router = express.Router();

router.post("/login", AdminAuthController.login);
router.post("/logout", AdminAuthController.logout);

export default router;
