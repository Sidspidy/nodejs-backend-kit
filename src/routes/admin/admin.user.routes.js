import express from "express";
import * as AdminUserController from "../../controllers/admin/admin.user.controller.js";
const router = express.Router();

router.get("/", AdminUserController.list);
router.get("/:id", AdminUserController.detail);
router.post("/", AdminUserController.create);
router.put("/:id", AdminUserController.update);
router.delete("/:id", AdminUserController.remove);

export default router;
