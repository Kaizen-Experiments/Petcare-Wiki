import Tag from '@/components/ui/Tag';

export default function PetHeader({ breed, fill, tc }) {
  return (
    <div className="flex items-start gap-3.5 mb-5">
      <span className="text-5xl leading-tight">{breed.emoji}</span>
      <div>
        <h1 className="font-heading text-3xl font-semibold leading-tight text-paw-text-primary dark:text-paw-dark-text-primary">{breed.name}</h1>
        <p className="text-sm text-paw-text-secondary dark:text-paw-dark-text-secondary mt-1">{breed.tagline}</p>
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {breed.tags.map(tag => (
            <Tag key={tag} label={tag} bg={fill} color={tc} />
          ))}
        </div>
      </div>
    </div>
  );
}
