import Link from 'next/link';

export default function ChatHeader({ breedData, speciesId, breedId }) {
  if (breedData) {
    const { breed } = breedData;
    return (
      <div className="px-4 py-3 border-b border-black/10 dark:border-white/10 bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary flex items-center gap-2.5 flex-shrink-0">
        <span className="text-lg">{breed.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-bold text-paw-text-primary dark:text-paw-dark-text-primary">Chatting about: {breed.name}s</div>
          <div className="text-[11px] text-paw-text-tertiary dark:text-paw-dark-text-tertiary">Breed-specific answers</div>
        </div>
        <Link
          href={`/pets/${speciesId}/${breedId}`}
          className="text-[11px] border border-black/20 dark:border-white/18 px-2.5 py-1 rounded-lg hover:bg-paw-bg-primary dark:hover:bg-paw-dark-bg-primary transition-colors text-paw-text-primary dark:text-paw-dark-text-primary"
        >
          View page →
        </Link>
        <Link
          href="/"
          className="text-[11px] border border-black/20 dark:border-white/18 px-2.5 py-1 rounded-lg hover:bg-paw-bg-primary dark:hover:bg-paw-dark-bg-primary transition-colors text-paw-text-primary dark:text-paw-dark-text-primary"
        >
          ← Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-3 border-b border-black/10 dark:border-white/10 bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary flex items-center gap-2.5 flex-shrink-0">
      <span className="text-[15px]">🐾</span>
      <div>
        <div className="font-heading text-[15px] font-semibold text-paw-text-primary dark:text-paw-dark-text-primary">Pet Expert Chat</div>
        <div className="text-[11px] text-paw-text-tertiary dark:text-paw-dark-text-tertiary">Ask about any species or breed</div>
      </div>
      <Link
        href="/"
        className="ml-auto text-[11px] border border-black/20 dark:border-white/18 px-2.5 py-1 rounded-lg hover:bg-paw-bg-primary dark:hover:bg-paw-dark-bg-primary transition-colors text-paw-text-primary dark:text-paw-dark-text-primary"
      >
        ← Browse
      </Link>
    </div>
  );
}
