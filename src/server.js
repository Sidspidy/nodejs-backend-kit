import app from "./app.js";
import { connectDB } from "./config/db.js";
import logger from "./shared/logger.js";
import { env } from "./config/env.js";

const PORT = env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    logger.error("❌ Server startup failed:", err);
    process.exit(1);
  }
})();
