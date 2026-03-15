'use client';

import { useParams } from 'next/navigation';
import ChatContainer from '@/components/chat/ChatContainer';

export default function BreedChatPage() {
  const { speciesId, breedId } = useParams();
  return <ChatContainer speciesId={speciesId} breedId={breedId} />;
}
