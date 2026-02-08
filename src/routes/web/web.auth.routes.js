import express from "express";
import { WebAuthController } from "../../controllers/web/web.auth.controller.js";
const router = express.Router();

router.post("/register", WebAuthController.register);
router.post("/login", WebAuthController.login);
router.post("/logout", WebAuthController.logout);

export default router;
