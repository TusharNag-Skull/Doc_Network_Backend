import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { requireAuth } from '../middleware/auth.js';
import { Connection } from '../models/Connection.js';

const router = Router();

router.post(
  '/request',
  requireAuth,
  [body('toUserId').isInt({ min: 1 })],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { toUserId } = req.body as { toUserId: number };
    if (toUserId === req.user!.id) return res.status(400).json({ error: 'Cannot connect to self' });
    const existing = await Connection.findOne({
      where: {
        requesterId: req.user!.id,
        addresseeId: toUserId,
      },
    });
    if (existing) return res.status(200).json({ connection: existing });
    const connection = await Connection.create({ requesterId: req.user!.id, addresseeId: toUserId, status: 'pending' });
    return res.status(201).json({ connection });
  }
);

router.post('/:id/accept', requireAuth, async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const connection = await Connection.findByPk(Number(id));
  if (!connection) return res.status(404).json({ error: 'Not found' });
  if (connection.addresseeId !== req.user!.id) return res.status(403).json({ error: 'Forbidden' });
  await connection.update({ status: 'accepted' });
  return res.json({ connection });
});

router.post('/:id/reject', requireAuth, async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const connection = await Connection.findByPk(Number(id));
  if (!connection) return res.status(404).json({ error: 'Not found' });
  if (connection.addresseeId !== req.user!.id) return res.status(403).json({ error: 'Forbidden' });
  await connection.update({ status: 'rejected' });
  return res.json({ connection });
});

router.get('/mine', requireAuth, async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const connections = await Connection.findAll({
    where: {
      // simplistic; in production, consider a union query or scopes
    },
  });
  const mine = connections.filter(
    (c) => c.requesterId === userId || c.addresseeId === userId
  );
  return res.json({ connections: mine });
});

export default router;


