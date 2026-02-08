import express from "express";
import { WebUserController } from "../../controllers/web/web.user.controller.js";
const router = express.Router();

router.get("/profile", WebUserController.profile);
router.put("/profile", WebUserController.updateProfile);

export default router;
