import React from 'react';
import { siteContent } from '../content/siteContent';

interface ChapterDotNavProps {
  activeId: string;
  onJumpTo: (href: string) => void;
}

export const ChapterDotNav: React.FC<ChapterDotNavProps> = ({
  activeId,
  onJumpTo,
}) => {
  return (
    <nav
      aria-label="Navigasi bab"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {siteContent.chapterNav.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              onJumpTo(`#${item.id}`);
            }}
            className="group flex items-center gap-2.5"
            aria-label={item.label}
          >
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-all ${
                isActive
                  ? 'bg-ink text-soy-cream opacity-100'
                  : 'bg-soy-cream/85 text-ink opacity-0 group-hover:opacity-100'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`block rounded-full transition-all ${
                isActive
                  ? 'h-3 w-3 bg-ink ring-2 ring-soy-gold'
                  : 'h-2 w-2 bg-ink/30 group-hover:bg-ink/70'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
};
