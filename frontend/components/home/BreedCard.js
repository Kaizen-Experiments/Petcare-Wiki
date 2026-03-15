import Link from 'next/link';
import Tag from '@/components/ui/Tag';

export default function BreedCard({ breed, speciesId, fill, tc }) {
  return (
    <Link href={`/pets/${speciesId}/${breed.id}`}>
      <div className="bg-paw-bg-primary dark:bg-paw-dark-bg-primary border border-black/10 dark:border-white/10 rounded-xl p-3.5 cursor-pointer hover:border-black/35 dark:hover:border-white/28 transition-colors h-full">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[22px]">{breed.emoji}</span>
          <div>
            <div className="font-bold text-[13px] text-paw-text-primary dark:text-paw-dark-text-primary">{breed.name}</div>
            <div className="text-[11px] text-paw-text-secondary dark:text-paw-dark-text-secondary">{breed.origin}</div>
          </div>
        </div>
        <p className="text-xs text-paw-text-secondary dark:text-paw-dark-text-secondary mb-2 leading-relaxed">{breed.tagline}</p>
        <div className="flex flex-wrap gap-1">
          {breed.tags.map(tag => (
            <Tag key={tag} label={tag} bg={fill} color={tc} />
          ))}
        </div>
      </div>
    </Link>
  );
}
