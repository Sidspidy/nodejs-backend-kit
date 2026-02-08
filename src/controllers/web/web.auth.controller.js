import User from "../../models/user.model.js";
import { Response } from "../../utils/response.js";
import {
  comparePassword,
  generateToken,
  hashPassword,
} from "../../utils/crypto.utils.js";

export const WebAuthController = {
  register: async (req, res) => {
    try {
      const { email, password, name } = req.body;
      const exists = await User.findOne({ email });
      if (exists) return Response.errors(res, "Email already registered");

      const hashed = await hashPassword(password);
      const user = await User.create({ email, password: hashed, name });

      const token = generateToken({ id: user._id, role: "user" });
      return Response.success(res, "Signup successful", { token, user });
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return Response.errors(res, "Invalid credentials", 401);

      const valid = await comparePassword(password, user.password);
      if (!valid) return Response.errors(res, "Invalid credentials", 401);

      const token = generateToken({ id: user._id, role: "user" });
      return Response.success(res, "Login successful", { token, user });
    } catch (err) {
      return Response.serverError(res, err);
    }
  },
  logout: async (req, res) => {
    return Response.success(res, "Logout successful");
  },
};
