import Link from 'next/link';

export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="flex gap-2 mb-7">
      <input
        type="text"
        placeholder="Search breeds, species, traits..."
        value={query}
        onChange={e => onQueryChange(e.target.value)}
        className="flex-1 text-sm py-2.5 px-4 border border-black/20 dark:border-white/18 rounded-xl bg-paw-bg-primary dark:bg-paw-dark-bg-primary text-paw-text-primary dark:text-paw-dark-text-primary focus:outline-none focus:border-black/35 dark:focus:border-white/28 placeholder:text-paw-text-tertiary"
      />
      <Link
        href="/chat"
        className="bg-paw-amber text-paw-amber-dark font-bold text-[13px] px-4 py-2.5 rounded-xl hover:opacity-85 transition-opacity whitespace-nowrap flex items-center"
      >
        💬 Ask anything
      </Link>
    </div>
  );
}
