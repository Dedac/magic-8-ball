import { ResponseEntry } from '../types';
import { getRandomResponse } from './response-sets';

const SYSTEM_PROMPT = `You are a mystical Magic 8 Ball. The user will ask you a yes/no question.
Respond with a single short, cryptic, fortune-teller-style answer (under 10 words).
Do NOT explain yourself. Do NOT ask follow-up questions.
Vary your tone: sometimes positive, sometimes negative, sometimes mysterious.
Examples: "The spirits whisper yes", "Darkness clouds that path", "Fate is undecided"`;

export async function getAiResponse(question: string): Promise<ResponseEntry> {
  try {
    const response = await fetch('http://localhost:1234/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'copilot',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: question },
        ],
        max_tokens: 30,
        temperature: 1.0,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI request failed: ${response.status}`);
    }

    const data: any = await response.json();
    const answer: string = data.choices?.[0]?.message?.content?.trim() ?? '';

    if (!answer) throw new Error('Empty AI response');

    // Simple heuristic to categorize
    const lower = answer.toLowerCase();
    const negWords = ['no', 'not', 'don\'t', 'never', 'doubt', 'dark', 'unlikely', 'won\'t'];
    const posWords = ['yes', 'certain', 'will', 'fortune', 'favor', 'bright', 'sure', 'definitely'];

    let category: ResponseEntry['category'] = 'neutral';
    if (negWords.some(w => lower.includes(w))) category = 'negative';
    else if (posWords.some(w => lower.includes(w))) category = 'positive';

    return { text: answer, category };
  } catch (err) {
    console.warn('AI response failed, falling back to Classic set:', (err as Error).message);
    return getRandomResponse('classic')!;
  }
}
