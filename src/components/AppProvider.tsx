"use client";

import React, { ReactNode } from 'react';
import { AppContext } from '@/context/AppContext';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { type Message, type ScheduledMessage, type Preferences, type Tone } from '@/lib/types';

export function AppProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useLocalStorage<Preferences>('sweet-nudge-prefs', {
    tone: 'romantic',
    content: '',
    loveLanguage: 'wordsOfAffirmation',
  });
  const [favorites, setFavorites] = useLocalStorage<Message[]>('sweet-nudge-favorites', []);
  const [scheduled, setScheduled] = useLocalStorage<ScheduledMessage[]>('sweet-nudge-scheduled', []);

  const addFavorite = (message: Message) => {
    if (!favorites.find(fav => fav.id === message.id)) {
      setFavorites([...favorites, message]);
    }
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };
  
  const isFavorite = (id: string) => {
    return favorites.some(fav => fav.id === id);
  };

  const addScheduled = (message: ScheduledMessage) => {
    setScheduled([...scheduled, message].sort((a, b) => new Date(a.sendAt).getTime() - new Date(b.sendAt).getTime()));
  };

  const removeScheduled = (id: string) => {
    setScheduled(scheduled.filter(sch => sch.id !== id));
  };

  const value = {
    preferences,
    setPreferences,
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    scheduled,
    addScheduled,
    removeScheduled,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
