export interface Message {
  id: string;
  text: string;
  createdAt: string;
}

export interface ScheduledMessage extends Message {
  sendAt: string;
}

export type Tone = 'funny' | 'romantic' | 'supportive';

export interface Preferences {
  tone: Tone;
  content: string;
}
