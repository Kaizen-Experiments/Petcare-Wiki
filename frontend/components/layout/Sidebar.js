'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { useHistory } from '@/hooks/useHistory';

export default function Sidebar() {
  const { history } = useHistory();

  return (
    <aside className="w-[244px] min-w-[244px] border-r border-black/10 dark:border-white/10 flex flex-col bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary overflow-y-auto">
      <div className="p-3 border-b border-black/10 dark:border-white/10">
        <div className="flex items-center justify-between mb-2.5">
          <Link href="/" className="font-heading text-[19px] font-semibold text-paw-text-primary dark:text-paw-dark-text-primary">
            PawPedia
          </Link>
          <ThemeToggle />
        </div>
        <Link
          href="/chat"
          className="block w-full text-center bg-paw-amber text-paw-amber-dark font-bold text-xs py-2 rounded-lg hover:opacity-85 transition-opacity"
        >
          + New conversation
        </Link>
      </div>
      <div className="px-3.5 pt-2.5 pb-1 text-[11px] text-paw-text-tertiary dark:text-paw-dark-text-tertiary font-bold tracking-wider">
        RECENT
      </div>
      <div className="flex-1 overflow-y-auto">
        {history.map(item => (
          <div key={item.id} className="flex items-center gap-2.5 py-2 px-3 mx-1.5 rounded-lg cursor-pointer hover:bg-paw-bg-primary dark:hover:bg-paw-dark-bg-primary transition-colors">
            <span className="text-[15px] flex-shrink-0">{item.label}</span>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate text-paw-text-primary dark:text-paw-dark-text-primary">{item.title}</div>
              <div className="text-[10px] text-paw-text-tertiary dark:text-paw-dark-text-tertiary mt-0.5">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
