import { HTTP_STATUS } from "../constants/httpStatus.js";

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res
        .status(HTTP_STATUS.FORBIDDEN)
        .json({ message: "Forbidden: Role not allowed" });
    }
    next();
  };
};
