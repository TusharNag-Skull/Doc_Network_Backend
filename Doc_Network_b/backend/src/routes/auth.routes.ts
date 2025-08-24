import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { loadEnv } from '../utils/env.js';
import crypto from 'crypto';
import { sendEmailVerification } from '../utils/mailer.js';

const router = Router();
const env = loadEnv();

router.post(
  '/signup',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    body('fullName').optional().isString().trim(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password, fullName } = req.body as { email: string; password: string; fullName?: string };
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const token = crypto.randomBytes(24).toString('hex');
    const expires = new Date(Date.now() + 1000 * 60 * 60 * 24);
    const user = await User.create({ email, passwordHash, role: 'doctor', emailVerified: false, emailVerificationToken: token, emailVerificationTokenExpiresAt: expires });
    await DoctorProfile.create({ userId: user.id, fullName, verificationStatus: 'pending' });
    const verifyUrl = `${env.FRONTEND_BASE_URL || 'http://localhost:3000'}/auth/verify?token=${token}`;
    try { await sendEmailVerification(email, verifyUrl); } catch {}
    return res.status(201).json({ message: 'Signup successful. Check your email for verification link.' });
  }
);

router.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').isString()],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body as { email: string; password: string };
    const user = await User.unscoped().findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    if (!user.emailVerified) return res.status(401).json({ error: 'Email not verified' });
    const token = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET || 'changeme', {
      expiresIn: env.JWT_EXPIRES_IN || '7d',
    } as jwt.SignOptions);
    const safeUser = await User.findByPk(user.id);
    return res.json({ token, user: safeUser });
  }
);

router.get('/verify', async (req: Request, res: Response) => {
  const { token } = req.query as { token?: string };
  if (!token) return res.status(400).json({ error: 'Missing token' });
  const user = await User.unscoped().findOne({ where: { emailVerificationToken: token } });
  if (!user) return res.status(400).json({ error: 'Invalid token' });
  if (user.emailVerificationTokenExpiresAt && user.emailVerificationTokenExpiresAt.getTime() < Date.now()) {
    return res.status(400).json({ error: 'Token expired' });
  }
  await user.update({ emailVerified: true, emailVerificationToken: null, emailVerificationTokenExpiresAt: null });
  return res.json({ message: 'Email verified. You can now log in.' });
});

router.post('/resend-verification', [body('email').isEmail().normalizeEmail()], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { email } = req.body as { email: string };
  const user = await User.unscoped().findOne({ where: { email } });
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (user.emailVerified) return res.status(400).json({ error: 'Already verified' });
  const token = crypto.randomBytes(24).toString('hex');
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24);
  await user.update({ emailVerificationToken: token, emailVerificationTokenExpiresAt: expires });
  const verifyUrl = `${env.FRONTEND_BASE_URL || 'http://localhost:3000'}/auth/verify?token=${token}`;
  try { await sendEmailVerification(email, verifyUrl); } catch {}
  return res.json({ message: 'Verification email sent' });
});

export default router;


