'use client';

import { useState, useEffect } from 'react';
import { fetchAllPets } from '@/lib/api';
import SearchBar from '@/components/home/SearchBar';
import SpeciesSection from '@/components/home/SpeciesSection';

export default function HomePage() {
  const [species, setSpecies] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchAllPets().then(setSpecies).catch(console.error);
  }, []);

  const filtered = query
    ? species
        .map(s => ({
          ...s,
          breeds: s.breeds.filter(b =>
            b.name.toLowerCase().includes(query.toLowerCase()) ||
            b.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
          )
        }))
        .filter(s => s.breeds.length > 0 || s.name.toLowerCase().includes(query.toLowerCase()))
    : species;

  return (
    <div className="max-w-[780px] mx-auto px-6 py-8">
      <div className="text-center mb-7">
        <h1 className="font-heading text-4xl font-semibold text-paw-text-primary dark:text-paw-dark-text-primary">PawPedia</h1>
        <p className="text-sm text-paw-text-secondary dark:text-paw-dark-text-secondary mt-1.5">
          Search any species or breed — or just ask
        </p>
      </div>
      <SearchBar query={query} onQueryChange={setQuery} />
      {filtered.map(s => (
        <SpeciesSection key={s.id} species={s} />
      ))}
    </div>
  );
}
