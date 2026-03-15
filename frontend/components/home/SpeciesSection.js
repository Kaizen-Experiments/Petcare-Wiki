import BreedCard from './BreedCard';

export default function SpeciesSection({ species }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-xl">{species.emoji}</span>
        <span className="font-heading text-lg font-semibold text-paw-text-primary dark:text-paw-dark-text-primary">{species.name}</span>
        <span className="text-[11px] text-paw-text-tertiary dark:text-paw-dark-text-tertiary">{species.count}</span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2">
        {species.breeds.map(breed => (
          <BreedCard
            key={breed.id}
            breed={breed}
            speciesId={species.id}
            fill={species.fill}
            tc={species.tc}
          />
        ))}
      </div>
    </div>
  );
}
