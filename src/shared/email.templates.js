export const emailTemplates = {
  welcome: ({ name }) => `
    <h2>Welcome, ${name}!</h2>
    <p>Thank you for registering. We're excited to have you with us.</p>
  `,
  resetPassword: ({ name, link }) => `
    <h2>Hi ${name},</h2>
    <p>Click the link below to reset your password:</p>
    <a href="${link}" target="_blank">${link}</a>
  `,
  otp: ({ name, otp }) => `
    <h2>Hello ${name},</h2>
    <p>Your OTP code is: <strong>${otp}</strong></p>
  `,
};
