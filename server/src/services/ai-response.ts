import { CopilotClient, approveAll } from '@github/copilot-sdk';
import { ResponseEntry } from '../types';
import { getRandomResponse } from './response-sets';

const SYSTEM_PROMPT = `You are a mystical Magic 8 Ball. The user will ask you a yes/no question.
Respond with a single short, cryptic, fortune-teller-style answer (under 10 words).
Do NOT explain yourself. Do NOT ask follow-up questions.
Vary your tone: sometimes positive, sometimes negative, sometimes mysterious.
Examples: "The spirits whisper yes", "Darkness clouds that path", "Fate is undecided"`;

let client: CopilotClient | null = null;

async function getClient(): Promise<CopilotClient> {
  if (!client) {
    client = new CopilotClient();
  }
  return client;
}

export async function getAiResponse(question: string): Promise<ResponseEntry> {
  try {
    const copilot = await getClient();
    const session = await copilot.createSession({
      model: 'gpt-4.1',
      systemMessage: { content: SYSTEM_PROMPT },
      onPermissionRequest: approveAll,
    });

    const response = await session.sendAndWait(
      { prompt: question },
      15000
    );

    const answer = response?.data?.content?.trim() ?? '';
    if (!answer) throw new Error('Empty AI response');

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

export async function shutdownAi(): Promise<void> {
  if (client) {
    await client.stop();
    client = null;
  }
}
