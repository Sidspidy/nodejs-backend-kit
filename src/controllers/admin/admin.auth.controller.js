import User from "../../models/user.model.js";
import { Response } from "../../utils/response.js";
import { comparePassword, generateToken } from "../../utils/crypto.utils.js";

export const AdminAuthController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await User.findOne({ email });
      if (!admin) return Response.errors(res, "Invalid credentials", 401);

      const valid = await comparePassword(password, admin.password);
      if (!valid) return Response.errors(res, "Invalid credentials", 401);

      const token = generateToken({ id: admin._id, role: "admin" });
      return Response.success(res, "Login successful", { token, admin });
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  logout: async (req, res) => {
    return Response.success(res, "Logout successful");
  },
};
