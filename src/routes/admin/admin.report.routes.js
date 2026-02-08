import express from "express";
import AdminReportController from "../../controllers/admin/admin.report.controller.js";
const router = express.Router();

router.get("/pdf", AdminReportController.generatePdf);
router.get("/excel", AdminReportController.generateExcel);

export default router;
