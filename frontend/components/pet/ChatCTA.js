import Link from 'next/link';

export default function ChatCTA({ breedName, speciesId, breedId }) {
  return (
    <div className="mt-6 p-4 bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary rounded-xl flex items-center justify-between gap-4 border border-black/10 dark:border-white/10">
      <div>
        <div className="font-bold text-[13px] text-paw-text-primary dark:text-paw-dark-text-primary">Questions about {breedName}s?</div>
        <div className="text-xs text-paw-text-secondary dark:text-paw-dark-text-secondary mt-0.5">Chat with our pet expert</div>
      </div>
      <Link
        href={`/chat/${speciesId}/${breedId}`}
        className="bg-paw-amber text-paw-amber-dark font-bold text-xs py-2 px-4 rounded-xl hover:opacity-85 transition-opacity whitespace-nowrap"
      >
        💬 Ask about {breedName}s
      </Link>
    </div>
  );
}
