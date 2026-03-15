'use client';

import { useState, useEffect, useRef } from 'react';
import { fetchBreed } from '@/lib/api';
import { useChat } from '@/hooks/useChat';
import { useHistory } from '@/hooks/useHistory';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import SuggestedPrompts from './SuggestedPrompts';

export default function ChatContainer({ speciesId = null, breedId = null }) {
  const [breedData, setBreedData] = useState(null);
  const { messages, loading, send } = useChat(speciesId, breedId);
  const { addEntry } = useHistory();
  const addedRef = useRef(false);

  useEffect(() => {
    if (speciesId && breedId) {
      fetchBreed(speciesId, breedId).then(data => {
        setBreedData(data);
        if (!addedRef.current) {
          addEntry({ type: 'chat', label: '💬', title: `Chat about ${data.breed.name}s` });
          addedRef.current = true;
        }
      });
    } else if (!addedRef.current) {
      addEntry({ type: 'chat', label: '💬', title: 'New conversation' });
      addedRef.current = true;
    }
  }, [speciesId, breedId]);

  return (
    <div className="flex flex-col h-full">
      <ChatHeader breedData={breedData} speciesId={speciesId} breedId={breedId} />
      <div className="flex-1 overflow-y-auto chat-scroll flex flex-col">
        {messages.length === 0 ? (
          <SuggestedPrompts breedData={breedData} onSelect={send} />
        ) : (
          <MessageList messages={messages} loading={loading} />
        )}
      </div>
      <ChatInput onSend={send} disabled={loading} />
    </div>
  );
}
