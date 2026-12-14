import 'dotenv/config';
import dns from 'dns';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import connectDB from './config/db';
import taskRoutes from './routes/taskRoutes';
import authRoutes from './routes/authRoutes';

if (process.env.MONGODB_URI?.startsWith('mongodb+srv://')) {
  dns.setServers((process.env.DNS_SERVERS || '8.8.8.8,8.8.4.4').split(','));
}

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL || true,
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Auth routes (public + profile)
app.use('/api/auth', authRoutes);

// Task routes (protected inside taskRoutes)
app.use('/api/tasks', taskRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 4040;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});