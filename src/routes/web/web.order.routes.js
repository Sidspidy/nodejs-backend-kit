import express from "express";
import WebOrderController from "../../controllers/web/web.order.controller.js";
const router = express.Router();

router.get("/", WebOrderController.list);
router.get("/:id", WebOrderController.detail);
router.post("/", WebOrderController.create);

export default router;
