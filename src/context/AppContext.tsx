import { type Message, type ScheduledMessage, type Preferences } from '@/lib/types';
import React from 'react';

interface AppContextType {
  preferences: Preferences;
  setPreferences: (preferences: Preferences) => void;
  favorites: Message[];
  addFavorite: (message: Message) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  scheduled: ScheduledMessage[];
  addScheduled: (message: ScheduledMessage) => void;
  removeScheduled: (id: string) => void;
}

export const AppContext = React.createContext<AppContextType | undefined>(undefined);

export function useAppContext() {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
