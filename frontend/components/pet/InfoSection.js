export default function InfoSection({ title, content }) {
  return (
    <div className="mb-4">
      <h2 className="font-heading text-[17px] font-semibold mb-1 text-paw-text-primary dark:text-paw-dark-text-primary">{title}</h2>
      <p className="text-sm text-paw-text-secondary dark:text-paw-dark-text-secondary leading-relaxed">{content}</p>
    </div>
  );
}
