export default function MessageBubble({ role, content }) {
  const isUser = role === 'user';

  return (
    <div className={`flex gap-2.5 items-end ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-7 h-7 min-w-[28px] rounded-full bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary border border-black/10 dark:border-white/10 flex items-center justify-center text-[13px]">
          🐾
        </div>
      )}
      <div
        className={`max-w-[74%] py-2.5 px-3.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-paw-amber text-paw-amber-dark font-semibold rounded-[16px_16px_4px_16px]'
            : 'bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary text-paw-text-primary dark:text-paw-dark-text-primary border border-black/10 dark:border-white/10 rounded-[16px_16px_16px_4px]'
        }`}
      >
        {content}
      </div>
    </div>
  );
}
