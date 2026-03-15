'use client';

import { useState, useRef } from 'react';

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText('');
    if (textareaRef.current) textareaRef.current.style.height = '';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setText(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 100) + 'px';
  };

  return (
    <div className="p-3 border-t border-black/10 dark:border-white/10 bg-paw-bg-primary dark:bg-paw-dark-bg-primary flex-shrink-0">
      <div className="flex gap-2 items-end">
        <textarea
          ref={textareaRef}
          rows={1}
          placeholder="Ask about any pet..."
          value={text}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          className="flex-1 resize-none overflow-y-auto max-h-[100px] py-2.5 px-3.5 text-[13px] border border-black/20 dark:border-white/18 rounded-xl bg-paw-bg-primary dark:bg-paw-dark-bg-primary text-paw-text-primary dark:text-paw-dark-text-primary focus:outline-none focus:border-black/35 dark:focus:border-white/28 placeholder:text-paw-text-tertiary font-sans"
        />
        <button
          onClick={handleSend}
          disabled={disabled}
          className="h-10 w-10 flex-shrink-0 bg-paw-amber text-paw-amber-dark font-bold rounded-xl hover:opacity-85 transition-opacity disabled:opacity-50 text-base flex items-center justify-center"
        >
          ↑
        </button>
      </div>
    </div>
  );
}
