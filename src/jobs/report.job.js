import cron from "node-cron";
import { generateReportAndSend } from "../services/report.service.js";

// ⏰ Run every day at midnight
cron.schedule("0 0 * * *", async () => {
  console.log("📊 Generating daily report...");
  try {
    await generateReportAndSend();
    console.log("✅ Daily report sent");
  } catch (err) {
    console.error("❌ Report generation failed:", err.message);
  }
});
