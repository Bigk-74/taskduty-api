// ============================================================
// EMAIL TEMPLATES – TASKDUTY
// Uses table-based layout for maximum email client compatibility
// Colors: Primary #1E3A3A (dark teal), Accent #974FD0 (purple)
// Project: TaskDuty
// ============================================================

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const verificationEmailTemplate = (
  name: string,
  verifyUrl: string
): { subject: string; html: string } => {
  const safeName = escapeHtml(name);
  return {
  subject: "Verify Your TaskDuty Email",
  html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Verify Your Email</title>
      <style>
        body { margin: 0; padding: 0; background-color: #f3f4f6; font-family: Arial, sans-serif; }
        .wrapper { width: 100%; background-color: #f3f4f6; padding: 40px 0; }
        .container { max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; }
        .header { background-color: #1E3A3A; padding: 32px 24px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; }
        .header p { color: #B1FFED; margin: 8px 0 0; font-size: 13px; }
        .body { padding: 32px 24px; }
        .body h2 { color: #1E3A3A; margin: 0 0 16px; font-size: 20px; }
        .body p { color: #444545; font-size: 14px; line-height: 1.7; margin: 0 0 20px; }
        .btn-wrap { text-align: center; padding: 8px 0 24px; }
        .btn { display: inline-block; background-color: #974FD0; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 700; }
        .note { color: #75928B; font-size: 12px; line-height: 1.6; margin: 0 0 8px; }
        .link-box { margin-top: 20px; padding: 14px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb; }
        .link-box p { color: #75928B; font-size: 11px; margin: 0 0 6px; }
        .link-box a { color: #1E3A3A; font-size: 11px; word-break: break-all; }
        .footer { background-color: #f9fafb; padding: 20px 24px; text-align: center; border-top: 1px solid #e5e7eb; }
        .footer p { color: #75928B; font-size: 11px; margin: 0; }
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; border-radius: 0 !important; }
          .body { padding: 24px 16px !important; }
          .header { padding: 24px 16px !important; }
          .btn { padding: 12px 24px !important; font-size: 14px !important; }
        }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="container">

          <div class="header">
            <h1>TaskDuty</h1>
            <p>Manage your tasks, achieve more</p>
          </div>

          <div class="body">
            <h2>Welcome, ${safeName}! </h2>
            <p>Thanks for creating your TaskDuty account. Please verify your email address by clicking the button below.</p>

            <div class="btn-wrap">
              <a href="${verifyUrl}" class="btn">Verify My Email</a>
            </div>

            <p class="note">This link expires in <strong>24 hours</strong>.</p>
            <p class="note">If you didn't create this account, ignore this email.</p>

            <div class="link-box">
              <p>Or copy and paste this link:</p>
              <a href="${verifyUrl}">${verifyUrl}</a>
            </div>
          </div>

          <div class="footer">
            <p>©️ ${new Date().getFullYear()} TaskDuty. All rights reserved.</p>
            <p style="margin-top:4px;">Stay organised, stay ahead.</p>
          </div>

        </div>
      </div>
    </body>
    </html>
  `,
  };
};

export const welcomeEmailTemplate = (
  name: string
): { subject: string; html: string } => {
  const safeName = escapeHtml(name);
  return {
  subject: "Welcome to TaskDuty! 🎉",
  html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Welcome</title>
      <style>
        body { margin: 0; padding: 0; background-color: #f3f4f6; font-family: Arial, sans-serif; }
        .wrapper { width: 100%; background-color: #f3f4f6; padding: 40px 0; }
        .container { max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; }
        .header { background-color: #1E3A3A; padding: 32px 24px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; }
        .body { padding: 32px 24px; }
        .body h2 { color: #1E3A3A; margin: 0 0 16px; font-size: 20px; }
        .body p { color: #444545; font-size: 14px; line-height: 1.7; margin: 0 0 16px; }
        .footer { background-color: #f9fafb; padding: 20px 24px; text-align: center; border-top: 1px solid #e5e7eb; }
        .footer p { color: #75928B; font-size: 11px; margin: 0; }
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; border-radius: 0 !important; }
          .body { padding: 24px 16px !important; }
          .header { padding: 24px 16px !important; }
        }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="container">

          <div class="header">
            <h1>TaskDuty</h1>
          </div>

          <div class="body">
            <h2>You're all set, ${safeName}! </h2>
            <p>Your email has been verified. You now have full access to TaskDuty – start creating tasks, stay organised, and boost your productivity.</p>
            <p style="color:#75928B;font-size:13px;">Welcome to the TaskDuty family!</p>
          </div>

          <div class="footer">
            <p>©️ ${new Date().getFullYear()} TaskDuty. All rights reserved.</p>
          </div>

        </div>
      </div>
    </body>
    </html>
  `,
  };
};

export const passwordResetEmailTemplate = (
  name: string,
  resetUrl: string
): { subject: string; html: string } => {
  const safeName = escapeHtml(name);
  return {
  subject: "Reset Your TaskDuty Password",
  html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Reset Password</title>
      <style>
        body { margin: 0; padding: 0; background-color: #f3f4f6; font-family: Arial, sans-serif; }
        .wrapper { width: 100%; background-color: #f3f4f6; padding: 40px 0; }
        .container { max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; }
        .header { background-color: #1E3A3A; padding: 32px 24px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; }
        .header p { color: #B1FFED; margin: 8px 0 0; font-size: 13px; }
        .body { padding: 32px 24px; }
        .body h2 { color: #1E3A3A; margin: 0 0 16px; font-size: 20px; }
        .body p { color: #444545; font-size: 14px; line-height: 1.7; margin: 0 0 20px; }
        .btn-wrap { text-align: center; padding: 8px 0 24px; }
        .btn { display: inline-block; background-color: #974FD0; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 700; }
        .note { color: #75928B; font-size: 12px; line-height: 1.6; margin: 0 0 8px; }
        .link-box { margin-top: 20px; padding: 14px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb; }
        .link-box p { color: #75928B; font-size: 11px; margin: 0 0 6px; }
        .link-box a { color: #1E3A3A; font-size: 11px; word-break: break-all; }
        .footer { background-color: #f9fafb; padding: 20px 24px; text-align: center; border-top: 1px solid #e5e7eb; }
        .footer p { color: #75928B; font-size: 11px; margin: 0; }
        @media only screen and (max-width: 600px) {
          .container { width: 100% !important; border-radius: 0 !important; }
          .body { padding: 24px 16px !important; }
          .header { padding: 24px 16px !important; }
          .btn { padding: 12px 24px !important; font-size: 14px !important; }
        }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="container">

          <div class="header">
            <h1>TaskDuty</h1>
            <p>Manage your tasks, achieve more</p>
          </div>

          <div class="body">
            <h2>Password Reset Request</h2>
            <p>Hi <strong>${safeName}</strong>,</p>
            <p>We received a request to reset your password. Click the button below to create a new one.</p>

            <div class="btn-wrap">
              <a href="${resetUrl}" class="btn">Reset My Password</a>
            </div>

            <p class="note">This link expires in <strong>1 hour</strong>.</p>
            <p class="note">If you didn't request this, ignore this email.</p>

            <div class="link-box">
              <p>Or copy and paste this link:</p>
              <a href="${resetUrl}">${resetUrl}</a>
            </div>
          </div>

          <div class="footer">
            <p>©️ ${new Date().getFullYear()} TaskDuty. All rights reserved.</p>
            <p style="margin-top:4px;">Stay organised, stay ahead.</p>
          </div>

        </div>
      </div>
    </body>
    </html>
  `,
  };
};