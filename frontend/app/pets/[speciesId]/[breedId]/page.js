'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { fetchBreed } from '@/lib/api';
import { useHistory } from '@/hooks/useHistory';
import PetHeader from '@/components/pet/PetHeader';
import StatsGrid from '@/components/pet/StatsGrid';
import InfoSection from '@/components/pet/InfoSection';
import ChatCTA from '@/components/pet/ChatCTA';
import Link from 'next/link';

export default function PetDetailPage() {
  const params = useParams();
  const { speciesId, breedId } = params;
  const [data, setData] = useState(null);
  const { addEntry } = useHistory();
  const addedRef = useRef(false);

  useEffect(() => {
    fetchBreed(speciesId, breedId).then(result => {
      setData(result);
      if (!addedRef.current) {
        addEntry({ type: 'pet', label: result.breed.emoji, title: result.breed.name });
        addedRef.current = true;
      }
    }).catch(console.error);
  }, [speciesId, breedId]);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-paw-text-tertiary dark:text-paw-dark-text-tertiary text-sm">Loading...</div>
      </div>
    );
  }

  const { species, breed } = data;

  return (
    <div className="max-w-[660px] mx-auto px-6 py-6">
      <Link
        href="/"
        className="inline-block text-xs border border-black/20 dark:border-white/18 rounded-lg px-3 py-1.5 mb-5 hover:bg-paw-bg-secondary dark:hover:bg-paw-dark-bg-tertiary transition-colors text-paw-text-primary dark:text-paw-dark-text-primary"
      >
        ← All pets
      </Link>
      <PetHeader breed={breed} fill={species.fill} tc={species.tc} />
      <StatsGrid lifespan={breed.lifespan} size={breed.size} origin={breed.origin} />
      <InfoSection title="Overview" content={breed.overview} />
      <InfoSection title="Care & keeping" content={breed.care} />
      <InfoSection title="Health notes" content={breed.health} />
      <ChatCTA breedName={breed.name} speciesId={speciesId} breedId={breedId} />
    </div>
  );
}
