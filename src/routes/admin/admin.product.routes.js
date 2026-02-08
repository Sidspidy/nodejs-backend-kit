import express from "express";
import { productController as AdminProductController } from "../../controllers/admin/admin.product.controller.js";
const router = express.Router();

router.get("/", AdminProductController.list);
router.post("/", AdminProductController.create);
router.put("/:id", AdminProductController.update);
router.delete("/:id", AdminProductController.remove);

export default router;
