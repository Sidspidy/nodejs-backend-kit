import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateToken = (payload, expiresIn = env.JWT_EXPIRES_IN) => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
};

export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, env.REFRESH_TOKEN_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRES_IN,
  });
};

export const verifyToken = (token, secret = env.JWT_SECRET) => {
  return jwt.verify(token, secret);
};

export const decodeToken = (token) => {
  return jwt.decode(token);
};
