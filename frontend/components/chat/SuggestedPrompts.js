import { GENERAL_SUGGESTIONS, getBreedSuggestions } from '@/lib/constants';

export default function SuggestedPrompts({ breedData, onSelect }) {
  const breed = breedData?.breed;
  const suggestions = breed ? getBreedSuggestions(breed.name) : GENERAL_SUGGESTIONS;

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-4 text-paw-text-tertiary dark:text-paw-dark-text-tertiary">
      <div className="text-3xl mb-2.5">{breed ? breed.emoji : '🐾'}</div>
      <div className="text-sm font-semibold text-paw-text-secondary dark:text-paw-dark-text-secondary mb-1">
        {breed ? `Ask me anything about ${breed.name}s` : 'Ask anything about any pet'}
      </div>
      <div className="text-xs text-paw-text-tertiary dark:text-paw-dark-text-tertiary mb-4">
        Diet, behaviour, care, health, breeds — I&apos;ve got you
      </div>
      <div className="flex flex-wrap gap-1.5 justify-center">
        {suggestions.map(q => (
          <button
            key={q}
            onClick={() => onSelect(q)}
            className="text-xs border border-black/20 dark:border-white/18 px-3 py-1.5 rounded-lg hover:bg-paw-bg-secondary dark:hover:bg-paw-dark-bg-tertiary transition-colors text-paw-text-primary dark:text-paw-dark-text-primary"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
