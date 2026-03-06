import { ResponseSet, ResponseEntry } from '../types';

const classic: ResponseSet = {
  name: 'classic',
  description: 'The original 20 Magic 8 Ball responses',
  responses: [
    { text: 'It is certain', category: 'positive' },
    { text: 'It is decidedly so', category: 'positive' },
    { text: 'Without a doubt', category: 'positive' },
    { text: 'Yes definitely', category: 'positive' },
    { text: 'You may rely on it', category: 'positive' },
    { text: 'As I see it, yes', category: 'positive' },
    { text: 'Most likely', category: 'positive' },
    { text: 'Outlook good', category: 'positive' },
    { text: 'Yes', category: 'positive' },
    { text: 'Signs point to yes', category: 'positive' },
    { text: 'Reply hazy, try again', category: 'neutral' },
    { text: 'Ask again later', category: 'neutral' },
    { text: 'Better not tell you now', category: 'neutral' },
    { text: 'Cannot predict now', category: 'neutral' },
    { text: 'Concentrate and ask again', category: 'neutral' },
    { text: "Don't count on it", category: 'negative' },
    { text: 'My reply is no', category: 'negative' },
    { text: 'My sources say no', category: 'negative' },
    { text: 'Outlook not so good', category: 'negative' },
    { text: 'Very doubtful', category: 'negative' },
  ],
};

const positive: ResponseSet = {
  name: 'positive',
  description: 'All encouraging and affirmative answers',
  responses: [
    { text: 'Absolutely yes!', category: 'positive' },
    { text: 'The stars align in your favor', category: 'positive' },
    { text: 'You were born for this', category: 'positive' },
    { text: 'Without question, yes', category: 'positive' },
    { text: 'The universe says GO', category: 'positive' },
    { text: 'Everything points to success', category: 'positive' },
    { text: 'Believe it — it\'s happening', category: 'positive' },
    { text: 'Fortune smiles upon you', category: 'positive' },
    { text: 'A thousand times yes', category: 'positive' },
    { text: 'Your destiny awaits', category: 'positive' },
  ],
};

const negative: ResponseSet = {
  name: 'negative',
  description: 'All discouraging and negative answers',
  responses: [
    { text: 'Absolutely not', category: 'negative' },
    { text: 'The odds are against you', category: 'negative' },
    { text: 'Not in this lifetime', category: 'negative' },
    { text: 'The spirits say no', category: 'negative' },
    { text: 'I wouldn\'t bet on it', category: 'negative' },
    { text: 'Nope. Not happening.', category: 'negative' },
    { text: 'The cosmos cringes at the thought', category: 'negative' },
    { text: 'Hard pass from the beyond', category: 'negative' },
    { text: 'That\'s a no from the universe', category: 'negative' },
    { text: 'Maybe try a different question', category: 'negative' },
  ],
};

const sarcastic: ResponseSet = {
  name: 'sarcastic',
  description: 'Witty, sarcastic responses',
  responses: [
    { text: 'Sure, and I\'m a real magic ball', category: 'neutral' },
    { text: 'LOL. No.', category: 'negative' },
    { text: 'Did you really need a ball to tell you that?', category: 'neutral' },
    { text: 'I mean, technically anything is possible...', category: 'neutral' },
    { text: 'Oh honey, bless your heart', category: 'negative' },
    { text: 'Let me check... still no', category: 'negative' },
    { text: 'Ask someone who cares', category: 'negative' },
    { text: 'The answer is inside you. Also it\'s no.', category: 'negative' },
    { text: 'Sure, why not. YOLO.', category: 'positive' },
    { text: 'I\'ve seen worse ideas... barely', category: 'neutral' },
  ],
};

const work: ResponseSet = {
  name: 'work',
  description: 'Office and career-themed responses',
  responses: [
    { text: 'Per my last email, yes', category: 'positive' },
    { text: 'Let\'s circle back on that', category: 'neutral' },
    { text: 'Synergies point to yes', category: 'positive' },
    { text: 'That\'s above my pay grade', category: 'neutral' },
    { text: 'Let\'s take this offline', category: 'neutral' },
    { text: 'Promoted! Just kidding. Maybe.', category: 'neutral' },
    { text: 'HR would not approve', category: 'negative' },
    { text: 'Your quarterly review says no', category: 'negative' },
    { text: 'The standup gods say yes', category: 'positive' },
    { text: 'Deploy on Friday? Absolutely not.', category: 'negative' },
  ],
};

const allSets: Map<string, ResponseSet> = new Map([
  ['classic', classic],
  ['positive', positive],
  ['negative', negative],
  ['sarcastic', sarcastic],
  ['work', work],
]);

export function getSetList(): { name: string; description: string }[] {
  return Array.from(allSets.values()).map(s => ({
    name: s.name,
    description: s.description,
  }));
}

export function getRandomResponse(setName: string): ResponseEntry | null {
  const set = allSets.get(setName);
  if (!set) return null;
  const idx = Math.floor(Math.random() * set.responses.length);
  return set.responses[idx];
}
