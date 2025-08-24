import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { requireAuth } from '../middleware/auth.js';
import { Post } from '../models/Post.js';
import { Comment } from '../models/Comment.js';
import { Like } from '../models/Like.js';

const router = Router();

router.post(
  '/',
  requireAuth,
  [body('contentText').isString().isLength({ min: 1 })],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { contentText, imageUrl } = req.body as { contentText: string; imageUrl?: string };
    const post = await Post.create({ authorId: req.user!.id, contentText, imageUrl });
    return res.status(201).json({ post });
  }
);

router.get('/', requireAuth, async (_req: Request, res: Response) => {
  const posts = await Post.findAll({ order: [['createdAt', 'DESC']], limit: 50 });
  return res.json({ posts });
});

router.post(
  '/:postId/like',
  requireAuth,
  async (req: Request, res: Response) => {
    const { postId } = req.params as { postId: string };
    const existing = await Like.findOne({ where: { postId: Number(postId), userId: req.user!.id } });
    if (existing) return res.status(200).json({ like: existing });
    const like = await Like.create({ postId: Number(postId), userId: req.user!.id });
    return res.status(201).json({ like });
  }
);

router.post(
  '/:postId/unlike',
  requireAuth,
  async (req: Request, res: Response) => {
    const { postId } = req.params as { postId: string };
    await Like.destroy({ where: { postId: Number(postId), userId: req.user!.id } });
    return res.status(204).send();
  }
);

router.post(
  '/:postId/comments',
  requireAuth,
  [body('text').isString().isLength({ min: 1 })],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { postId } = req.params as { postId: string };
    const { text } = req.body as { text: string };
    const comment = await Comment.create({ postId: Number(postId), authorId: req.user!.id, text });
    return res.status(201).json({ comment });
  }
);

router.get('/:postId/comments', requireAuth, async (req: Request, res: Response) => {
  const { postId } = req.params as { postId: string };
  const comments = await Comment.findAll({ where: { postId: Number(postId) }, order: [['createdAt', 'ASC']] });
  return res.json({ comments });
});

export default router;


