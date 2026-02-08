import express from "express";
import { FileController as SharedFileController } from "../../controllers/shared/file.controller.js";
const router = express.Router();

router.post("/upload", SharedFileController.upload);
router.get("/:filename", SharedFileController.getFile);

export default router;
