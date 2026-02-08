import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";
import logger from "./shared/logger.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(cookieParser());

if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

app.use((req, res, next) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});

app.use("/api/v1", routes);

app.get("/", (req, res) => {
    res.send("🚀 Backend is running...");
});

// Global Error Handler
app.use((err, req, res, next) => {
    logger.error(err.message);
    res.status(500).json({ success: false, message: err.message });
});

export default app;
