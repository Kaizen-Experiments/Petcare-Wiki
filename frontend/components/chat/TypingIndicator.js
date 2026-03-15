export default function TypingIndicator() {
  return (
    <div className="flex gap-2.5 items-center">
      <div className="w-7 h-7 min-w-[28px] rounded-full bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary border border-black/10 dark:border-white/10 flex items-center justify-center text-[13px]">
        🐾
      </div>
      <div className="bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary border border-black/10 dark:border-white/10 rounded-[16px_16px_16px_4px] py-3 px-3.5 flex gap-1 items-center">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className="w-[5px] h-[5px] rounded-full bg-paw-text-tertiary inline-block"
            style={{ animation: `bounce 0.9s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </div>
    </div>
  );
}
