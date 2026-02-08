import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { HTTP_STATUS, MESSAGES } from "../constants/index.js";
import User from "../models/user.model.js";

export const authenticate = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token)
    return res
      .status(HTTP_STATUS.UNAUTHORIZED)
      .json({ message: MESSAGES.AUTH.UNAUTHORIZED });

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user)
      return res
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json({ message: MESSAGES.AUTH.UNAUTHORIZED });

    req.user = user;
    next();
  } catch {
    return res
      .status(HTTP_STATUS.UNAUTHORIZED)
      .json({ message: MESSAGES.AUTH.TOKEN_EXPIRED });
  }
};
