import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadEnv } from './utils/env.js';
import { sequelize } from './db/sequelize.js';
import authRouter from './routes/auth.routes.js';
import profileRouter from './routes/profile.routes.js';
import postsRouter from './routes/posts.routes.js';
import connectionsRouter from './routes/connections.routes.js';
import searchRouter from './routes/search.routes.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const env = loadEnv();
const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: env.CORS_ORIGIN?.split(',') || '*',
    credentials: true,
}));
const limiter = rateLimit({
    windowMs: Number(env.RATE_LIMIT_WINDOW_MS || 60_000),
    max: Number(env.RATE_LIMIT_MAX || 100),
});
app.use('/api/', limiter);
// Static uploads
const uploadsDir = path.resolve(env.UPLOAD_DIR || path.join(__dirname, '..', '..', 'uploads'));
app.use('/uploads', express.static(uploadsDir));
// Health
app.get('/health', (_req, res) => res.json({ ok: true }));
// Initialize DB connection early
sequelize.authenticate().catch((err) => {
    // eslint-disable-next-line no-console
    console.error('DB connection error', err);
});
// Routes
app.use('/api/auth', authRouter);
app.use('/api/profile', profileRouter);
app.use('/api/posts', postsRouter);
app.use('/api/connections', connectionsRouter);
app.use('/api/search', searchRouter);
// Error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err, _req, res, _next) => {
    // eslint-disable-next-line no-console
    console.error(err);
    const status = (typeof err === 'object' && err && 'status' in err && typeof err.status === 'number') ? err.status : 500;
    const message = (typeof err === 'object' && err && 'message' in err && typeof err.message === 'string') ? err.message : 'Internal Server Error';
    res.status(status).json({ error: message });
});
export default app;
