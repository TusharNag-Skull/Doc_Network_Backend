import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import multer from 'multer';
import path from 'path';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { loadEnv } from '../utils/env.js';

const router = Router();
const env = loadEnv();

const upload = multer({ dest: env.UPLOAD_DIR || path.resolve('uploads') });

router.get('/me', requireAuth, async (req: Request, res: Response) => {
  const profile = await DoctorProfile.findOne({ where: { userId: req.user!.id } });
  return res.json({ profile });
});

router.put(
  '/me',
  requireAuth,
  [
    body('fullName').optional().isString().trim(),
    body('specialization').optional().isString().trim(),
    body('location').optional().isString().trim(),
    body('yearsOfExperience').optional().isInt({ min: 0 }),
    body('hospitalOrClinic').optional().isString().trim(),
    body('education').optional().isString().trim(),
    body('gender').optional().isIn(['Female', 'Male', 'Non-binary', 'Prefer not to say']),
    body('dateOfBirth').optional().isISO8601(),
    body('country').optional().isString().trim(),
    body('stateProvince').optional().isString().trim(),
    body('city').optional().isString().trim(),
    body('phone').optional().isString().trim(),
    body('languages').optional().isString().trim(),
    body('bio').optional().isString().trim(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const profile = await DoctorProfile.findOne({ where: { userId: req.user!.id } });
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    await profile.update(req.body);
    return res.json({ profile });
  }
);

router.post('/me/license', requireAuth, upload.single('license'), async (req: Request, res: Response) => {
  const profile = await DoctorProfile.findOne({ where: { userId: req.user!.id } });
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const url = `/uploads/${req.file.filename}`;
  await profile.update({ licenseFileUrl: url, verificationStatus: 'pending' });
  return res.status(201).json({ licenseFileUrl: url, profile });
});

router.post(
  '/:userId/verify',
  requireAuth,
  requireRole(['admin']),
  [body('status').isIn(['approved', 'rejected']), body('notes').optional().isString().trim()],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { userId } = req.params as { userId: string };
    const { status, notes } = req.body as { status: 'approved' | 'rejected'; notes?: string };
    const profile = await DoctorProfile.findOne({ where: { userId: Number(userId) } });
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    await profile.update({ verificationStatus: status, verificationNotes: notes, verifiedByAdminId: req.user!.id });
    return res.json({ profile });
  }
);

export default router;


