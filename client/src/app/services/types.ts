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

export interface ResponseSetInfo {
  name: string;
  description: string;
}
