import { useState } from 'react';
import { TableOfContents } from './book-reader/TableOfContents';
import { BigBookContent } from './BookContent';

export function BigBookReader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col subpixel-antialiased font-serif bg-taupe-200">
      <header id="navbar" className={`${menuOpen ? 'hidden' : ''} fixed top-0 left-0 right-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-row-reverse justify-between bg-none">
          <button
            id="menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-fit px-2 mt-1 h-10 rounded-lg bg-(--color-background) dark:text-taupe-400 dark:border-taupe-400 font-serif border "
          >
            Menu
          </button>
        </div>
      </header>

      <div
        id="backdrop"
        className={`${menuOpen ? '' : 'hidden'} fixed inset-0 z-30 bg-stone-900/50 transition-opacity`}
      >
        <button className="w-full h-full" onClick={() => setMenuOpen(false)}></button>
      </div>

      <TableOfContents open={menuOpen} closeMenu={() => setMenuOpen(false)} />
      <BigBookContent />
    </div>
  );
}
