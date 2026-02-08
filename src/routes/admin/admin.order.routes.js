import express from "express";
import AdminOrderController from "../../controllers/admin/admin.order.controller.js";
const router = express.Router();

router.get("/", AdminOrderController.list);
router.get("/:id", AdminOrderController.detail);
router.put("/:id", AdminOrderController.update);

export default router;
