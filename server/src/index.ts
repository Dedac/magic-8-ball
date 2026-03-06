import express from 'express';
import cors from 'cors';
import eightBallRouter from './routes/eight-ball';
import { shutdownAi } from './services/ai-response';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', eightBallRouter);

// Serve Angular build in production
app.use(express.static('../client/dist/client/browser'));

app.listen(PORT, () => {
  console.log(`🎱 Magic 8 Ball server running on http://localhost:${PORT}`);
});

process.on('SIGINT', async () => {
  console.log('\nShutting down...');
  await shutdownAi();
  process.exit(0);
});
