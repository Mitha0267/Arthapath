import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import healthRouter from './routes/health';
import marketRouter from './routes/market';
import financeRouter from './routes/finance';
import aiRouter from './routes/ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mount API routes
app.use('/api/health', healthRouter);
app.use('/api/market', marketRouter);
app.use('/api/finance', financeRouter);
app.use('/api/ai', aiRouter);

app.listen(PORT, () => {
  console.log(`🚀 ArthaWise WealthTech API Server running on port ${PORT}`);
  console.log(`✨ CodeFury 9.0 Hackathon Edition`);
});

export default app;
