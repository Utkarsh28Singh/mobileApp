import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Movie = {
  id: number;
  poster_path?: string | null;
  title: string;
  vote_average?: number;
};

type SavedContextType = {
  saved: Movie[];
  isSaved: (id: number) => boolean;
  toggleSave: (movie: Movie) => void;
  clearAll: () => void;
};

const KEY = 'SAVED_MOVIES_V1';

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export const SavedProvider = ({ children }: { children: React.ReactNode }) => {
  const [saved, setSaved] = useState<Movie[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setSaved(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed to load saved movies', e);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(KEY, JSON.stringify(saved));
      } catch (e) {
        console.warn('Failed to persist saved movies', e);
      }
    })();
  }, [saved]);

  const isSaved = (id: number) => saved.some((m) => m.id === id);

  const toggleSave = (movie: Movie) => {
    setSaved((prev) => {
      if (prev.some((m) => m.id === movie.id)) {
        return prev.filter((m) => m.id !== movie.id);
      }
      return [movie, ...prev];
    });
  };

  const clearAll = () => setSaved([]);

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggleSave, clearAll }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved must be used within SavedProvider');
  return ctx;
};

export default SavedContext;
