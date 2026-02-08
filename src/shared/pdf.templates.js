import PDFDocument from "pdfkit";

export const generateInvoicePDF = (order) => {
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  doc.fontSize(20).text("Invoice", { align: "center" }).moveDown();
  doc.fontSize(12).text(`Order ID: ${order._id}`);
  doc.text(`Customer: ${order.user.name}`);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`);

  doc.moveDown().text("Items:");
  order.items.forEach((item, i) => {
    doc.text(`${i + 1}. ${item.name} x ${item.quantity} - ₹${item.price}`);
  });

  doc.moveDown().text(`Total: ₹${order.total}`);

  doc.end();
  return doc;
};
