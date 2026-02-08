import express from "express";
import WebProductController from "../../controllers/web/web.product.controller.js";
const router = express.Router();

router.get("/", WebProductController.list);
router.get("/:id", WebProductController.detail);

export default router;
