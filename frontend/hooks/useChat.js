'use client';

import { useState, useCallback } from 'react';
import { sendChatMessage } from '@/lib/api';

export function useChat(speciesId = null, breedId = null) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = useCallback(async (text) => {
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', content: text.trim() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const reply = await sendChatMessage(updatedMessages, speciesId, breedId);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Something went wrong. Please try again."
      }]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading, speciesId, breedId]);

  return { messages, loading, send };
}
