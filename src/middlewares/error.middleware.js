import { HTTP_STATUS } from "../constants/httpStatus.js";
import logger from "../shared/logger.js";

export const errorHandler = (err, req, res, next) => {
  logger.error(err.stack || err.message);
  res.status(err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    message: err.message || "Internal Server Error",
  });
};
