import * as ReportService from "../../services/report.service.js";
import { Response } from "../../utils/response.js";

const AdminReportController = {
  generatePdf: async (req, res) => {
    try {
      const stream = await ReportService.generatePdf(req.query);
      stream.pipe(res);
    } catch (err) {
      return Response.errors(res, err);
    }
  },

  generateExcel: async (req, res) => {
    try {
      const file = await ReportService.generateExcel(req.query);
      res.download(file.path, file.filename);
    } catch (err) {
      return Response.errors(res, err);
    }
  },
};

export default AdminReportController;
