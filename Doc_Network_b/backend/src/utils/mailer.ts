import nodemailer from 'nodemailer';
import { loadEnv } from './env.js';

const env = loadEnv();

export const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: Number(env.SMTP_PORT || 587),
  secure: false,
  auth: env.SMTP_USER && env.SMTP_PASS ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
});

export async function sendEmailVerification(email: string, verifyUrl: string) {
  const from = env.SMTP_FROM || 'no-reply@docnetwork.local';
  const result = await transporter.sendMail({
    from,
    to: email,
    subject: 'Verify your email - DOCNetwork',
    html: `<p>Welcome to DOCNetwork!</p>
      <p>Please verify your email by clicking the link below:</p>
      <p><a href="${verifyUrl}">Verify email</a></p>
      <p>If you didn't sign up, you can ignore this email.</p>`,
  });
  return result;
}


