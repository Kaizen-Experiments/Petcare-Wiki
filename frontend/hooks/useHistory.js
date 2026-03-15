'use client';

import { createContext, useContext, useState } from 'react';

const SEED_HISTORY = [
  { id: 's1', type: 'chat', label: '💬', title: 'Are Maine Coons good with kids?', time: '2 min ago' },
  { id: 's2', type: 'pet',  label: '🦮', title: 'Golden Retriever', time: '12 min ago' },
  { id: 's3', type: 'chat', label: '💬', title: 'Best fish for beginners', time: '1 hr ago' },
  { id: 's4', type: 'pet',  label: '🐾', title: 'French Bulldog', time: '3 hrs ago' },
  { id: 's5', type: 'chat', label: '💬', title: 'Introducing a cat to a dog', time: 'Yesterday' },
  { id: 's6', type: 'pet',  label: '🦜', title: 'Budgerigar', time: 'Yesterday' }
];

const HistoryContext = createContext(null);

export function HistoryProvider({ children }) {
  const [history, setHistory] = useState(SEED_HISTORY);

  const addEntry = (entry) => {
    setHistory(prev => [
      { id: 'h' + Date.now(), ...entry, time: 'Just now' },
      ...prev
    ]);
  };

  return (
    <HistoryContext.Provider value={{ history, addEntry }}>
      {children}
    </HistoryContext.Provider>
  );
}

export const useHistory = () => {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used within HistoryProvider');
  return ctx;
};
