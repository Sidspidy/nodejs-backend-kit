import { sendEmail } from "../../services/email.service.js";
import { sendSMS } from "../../services/sms.service.js";
import { sendPush } from "../../services/push.service.js";
import { Response } from "../../utils/response.js";

export const NotificationController = {
  email: async (req, res) => {
    try {
      const { to, subject, html } = req.body;
      await sendEmail({ to, subject, html });
      return Response.success(res, "Email sent");
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  sms: async (req, res) => {
    try {
      const { to, body } = req.body;
      await sendSMS({ to, body });
      return Response.success(res, "SMS sent");
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  push: async (req, res) => {
    try {
      const { deviceToken, title, body } = req.body;
      await sendPush({ deviceToken, title, body });
      return Response.success(res, "Push notification sent");
    } catch (err) {
      return Response.serverError(res, err);
    }
  },
};
