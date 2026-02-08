import User from "../../models/user.model.js";
import { Response } from "../../utils/response.js";

export const WebUserController = {
  profile: async (req, res) => {
    try {
      const user = await User.findById(req.user._id).select("-password");
      return Response.success(res, "Profile fetched", user);
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  updateProfile: async (req, res) => {
    try {
      const updated = await User.findByIdAndUpdate(req.user._id, req.body, {
        new: true,
      }).select("-password");
      return Response.success(res, "Profile updated", updated);
    } catch (err) {
      return Response.serverError(res, err);
    }
  },
};
