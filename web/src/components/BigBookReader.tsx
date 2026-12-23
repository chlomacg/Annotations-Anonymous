import { useState } from 'react';
import { TableOfContents } from './book-reader/TableOfContents';
import { BigBookContent } from './BigBookContent';
import { type Settings } from './book-reader/ReaderSettingsMenu';
import { LoginDialog } from './LoginDialog';
import { PromptLoginContext } from '@/lib/hooks/usePromptLogin';

export function BigBookReader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [settings, saveSettings] = useState<Settings>({
    font: 'font-serif',
    fontSize: 'text-lg',
    justifyText: true,
  });

  const [loginPrompted, setLoginPrompted] = useState(false);
  const [prompt, setPrompt] = useState({ message: '', description: '' });

  const promptLogin =
    ({ message, description }: { message: string; description: string }) =>
    () => {
      setPrompt({ message, description });
      setLoginPrompted(true);
    };

  const closeMenu = () => setMenuOpen(false);

  return (
    <PromptLoginContext value={promptLogin}>
      <div className={`flex flex-col subpixel-antialiased ${settings.font}`}>
        <LoginDialog loginPrompted={loginPrompted} prompt={prompt} setLoginPrompted={setLoginPrompted} />
        <header id="navbar" className={`${menuOpen ? 'hidden' : ''} fixed top-0 left-0 right-0 z-50`}>
          <div className="max-w-7xl mx-auto px-4 flex flex-row-reverse justify-between bg-none">
            <button
              id="menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="cursor-pointer w-fit px-2 mt-4 h-10 rounded-lg bg-(--color-background) dark:text-taupe-400 dark:border-taupe-400 font-serif border "
            >
              Menu
            </button>
          </div>
        </header>

        <div
          id="backdrop"
          className={`${menuOpen ? '' : 'hidden'} fixed inset-0 z-30 bg-stone-900/50 transition-opacity`}
        >
          <button className="w-full h-full" onClick={closeMenu}></button>
        </div>

        <TableOfContents settings={settings} saveSettings={saveSettings} open={menuOpen} closeMenu={closeMenu} />
        {/* font-sm font-base font-lg font-xl font-2xl */}
        <div className={`${settings.font} ${settings.justifyText ? 'text-justify' : 'text-left'} ${settings.fontSize}`}>
          <BigBookContent />
        </div>
      </div>
    </PromptLoginContext>
  );
}
