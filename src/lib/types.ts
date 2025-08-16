export interface Message {
  id: string;
  text: string;
  createdAt: string;
}

export interface ScheduledMessage extends Message {
  sendAt: string;
}

export type Tone = 'funny' | 'romantic' | 'supportive';

export type LoveLanguage = 'wordsOfAffirmation' | 'actsOfService' | 'receivingGifts' | 'qualityTime' | 'physicalTouch';

export interface Preferences {
  tone: Tone;
  content: string;
  loveLanguage: LoveLanguage;
}
