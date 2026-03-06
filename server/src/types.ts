export interface ShakeRequest {
  question: string;
  mode: 'set' | 'ai';
  setName?: string;
}

export interface ShakeResponse {
  answer: string;
  category: 'positive' | 'neutral' | 'negative';
  source: string;
}

export interface ResponseEntry {
  text: string;
  category: 'positive' | 'neutral' | 'negative';
}

export interface ResponseSet {
  name: string;
  description: string;
  responses: ResponseEntry[];
}
