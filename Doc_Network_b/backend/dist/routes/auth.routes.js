import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { loadEnv } from '../utils/env.js';
const router = Router();
const env = loadEnv();
router.post('/signup', [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    body('fullName').optional().isString().trim(),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });
    const { email, password, fullName } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing)
        return res.status(409).json({ error: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash, role: 'doctor' });
    await DoctorProfile.create({ userId: user.id, fullName, verificationStatus: 'pending' });
    const token = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET || 'changeme', {
        expiresIn: env.JWT_EXPIRES_IN || '7d',
    });
    return res.status(201).json({ token, user });
});
router.post('/login', [body('email').isEmail().normalizeEmail(), body('password').isString()], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    const user = await User.unscoped().findOne({ where: { email } });
    if (!user)
        return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok)
        return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET || 'changeme', {
        expiresIn: env.JWT_EXPIRES_IN || '7d',
    });
    const safeUser = await User.findByPk(user.id);
    return res.json({ token, user: safeUser });
});
export default router;
