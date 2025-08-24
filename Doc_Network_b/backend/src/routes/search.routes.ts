import { Router, Request, Response } from 'express';
import { Op } from 'sequelize';
import { requireAuth } from '../middleware/auth.js';
import { DoctorProfile } from '../models/DoctorProfile.js';

const router = Router();

router.get('/', requireAuth, async (req: Request, res: Response) => {
  const { specialization, location, name } = req.query as Record<string, string | undefined>;
  const where: any = {};
  if (specialization) where.specialization = { [Op.iLike]: `%${specialization}%` };
  if (location) where.location = { [Op.iLike]: `%${location}%` };
  if (name) where.fullName = { [Op.iLike]: `%${name}%` };
  const results = await DoctorProfile.findAll({ where, limit: 50, order: [['fullName', 'ASC']] });
  return res.json({ results });
});

export default router;


