import { sendEmail } from "../services/email.service.js";
import { emailTemplates } from "../shared/email.templates.js";

// Use in queue systems like Bull, Agenda, or directly
export const sendWelcomeEmail = async ({ to, name }) => {
  await sendEmail({
    to,
    subject: "Welcome to Our Platform 🎉",
    html: emailTemplates.welcome({ name }),
  });
};

export const sendResetPasswordEmail = async ({ to, name, link }) => {
  await sendEmail({
    to,
    subject: "Reset Your Password 🔐",
    html: emailTemplates.resetPassword({ name, link }),
  });
};

export const sendOtpEmail = async ({ to, name, otp }) => {
  await sendEmail({
    to,
    subject: "Your OTP Code 🔢",
    html: emailTemplates.otp({ name, otp }),
  });
};
