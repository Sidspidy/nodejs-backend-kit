import ExcelJS from "exceljs";
import PDFDocument from "pdfkit";
import fs from "fs";

export const generateExcel = async (data, headers, filePath) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Report");

  sheet.columns = headers.map((h) => ({ header: h.label, key: h.key }));
  sheet.addRows(data);
  await workbook.xlsx.writeFile(filePath);
};

export const generatePDF = (content, filePath) => {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));
  doc.text(content);
  doc.end();
};
