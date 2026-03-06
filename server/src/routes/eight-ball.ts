import { Router, Request, Response } from 'express';
import { ShakeRequest, ShakeResponse } from '../types';
import { getSetList, getRandomResponse } from '../services/response-sets';
import { getAiResponse } from '../services/ai-response';

const router = Router();

router.get('/sets', (_req: Request, res: Response) => {
  res.json(getSetList());
});

router.post('/shake', async (req: Request, res: Response) => {
  const { question, mode, setName }: ShakeRequest = req.body;

  if (!question?.trim()) {
    res.status(400).json({ error: 'A question is required' });
    return;
  }

  if (mode === 'ai') {
    const entry = await getAiResponse(question);
    const response: ShakeResponse = {
      answer: entry.text,
      category: entry.category,
      source: 'ai',
    };
    res.json(response);
    return;
  }

  // Default to set mode
  const name = setName || 'classic';
  const entry = getRandomResponse(name);
  if (!entry) {
    res.status(400).json({ error: `Unknown set: ${name}` });
    return;
  }

  const response: ShakeResponse = {
    answer: entry.text,
    category: entry.category,
    source: name,
  };
  res.json(response);
});

export default router;
