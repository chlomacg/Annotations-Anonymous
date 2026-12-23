import { Dices, Settings as SettingsIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { titlesAndLinks, type Setter, type TitlesAndLinks } from '@/lib/utils';
import { ReaderSettingsMenu, type Settings } from './ReaderSettingsMenu';

export function TableOfContents({
  open,
  closeMenu,
  settings,
  saveSettings,
}: {
  open: boolean;
  closeMenu: () => void;
  settings: Settings;
  saveSettings: Setter<Settings>;
}) {
  const [settingsPaneOpen, setSettingsPaneState] = useState(false);
  const [gearSpinning, setGearSpinning] = useState(false);

  const [unsavedSettings, setUnsavedSettings] = useState(settings);

  const links = titlesAndLinks.flatMap((el) => (Array.isArray(el) ? el.slice(1).map(({ link }) => link) : el.link));

  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const itemRefs = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);

  function openAllSubMenus() {
    const detailsList = containerRef.current?.querySelectorAll('details');

    detailsList?.forEach((el) => {
      el.open = true;
    });
  }

  // Scroll the active item into view whenever activeIndex updates
  useEffect(() => {
    if (activeItem === null) return;
    const activeEl = itemRefs.current[links.findIndex((x) => x === activeItem)];
    if (!activeEl) return;

    activeEl.scrollIntoView({
      behavior: isSpinning ? 'auto' : 'smooth',
      block: 'center',
    });
  }, [activeItem, isSpinning, links]);

  const spin = () => {
    if (!links.length || isSpinning) return;
    openAllSubMenus();

    clearTimeout(timeoutRef.current);
    setIsSpinning(true);
    setSelectedItem(null);

    const winnerIndex = Math.floor(Math.random() * links.length);
    const totalSteps = links.length + winnerIndex;
    const tick = (totalTime: number) => {
      const step = Math.floor((totalSteps / 88) * (105 + -800 / (totalTime + 7.5)));
      const current = step % links.length;
      setActiveItem(links[current]);

      if (step >= totalSteps) {
        setActiveItem(links[winnerIndex]);
        setSelectedItem(links[winnerIndex]);
        setIsSpinning(false);
        setTimeout(() => {
          const winnerAnchor = itemRefs.current[winnerIndex];
          winnerAnchor.click();
          closeMenu();
        }, 1500);
        return;
      }
      timeoutRef.current = setTimeout(() => tick(totalTime + 0.1), 10);
    };

    tick(0);
  };

  const menu = (
    <div className="block">
      <span>Table of Contents</span>
      {makeMenu(titlesAndLinks)}
    </div>
  );

  function makeMenu(titlesAndLinks: TitlesAndLinks): React.ReactElement {
    return (
      <>
        {titlesAndLinks.map((el, i) => {
          if (Array.isArray(el)) {
            return (
              <details
                key={`${el[0].link}`}
                className={`group/${el[0].link} rounded-lg bg-taupe-800 py-2.5 px-4 mt-1 mb-3`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-taupe-300 hover:text-white">
                  <span className="block rounded-lg text-sm font-medium">{el[0].title}</span>
                  <svg
                    className={`h-5 w-5 transition-transform duration-200 group-open/${el[0].link}:rotate-180`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="block ml-2 mt-2">{makeMenu(el.slice(1))}</div>
              </details>
            );
          } else {
            const active = activeItem === el.link;
            const selected = selectedItem === el.link;

            return (
              <a
                key={i}
                ref={(l) => {
                  itemRefs.current[links.findIndex((x) => x === el.link)] = l!;
                }}
                href={`/#${el.link}`}
                className={`block rounded-lg px-4 py-2.5 text-sm font-medium ${selected ? 'animate-blink text-orange-200 bg-taupe-800' : active ? 'font-bold text-orange-200 bg-taupe-800' : 'text-taupe-300'} hover:bg-taupe-800 hover:text-white`}
              >
                {el.title}
              </a>
            );
          }
        })}
      </>
    );
  }

  return (
    <aside
      id="sidebar"
      className={`${open ? '' : 'translate-x-full'} ${unsavedSettings.font} ${unsavedSettings.fontSize} bg-(--color-background) z-60 overflow-y-auto fixed inset-y-0 right-0 w-64 transform transition-transform duration-300 ease-in-out`}
    >
      <div className="flex items-center justify-between border-b border-taupe-800 px-6 py-4">
        <button
          onClick={() => {
            setSettingsPaneState(!settingsPaneOpen);
            setGearSpinning(true);
          }}
          onAnimationEnd={() => setGearSpinning(false)}
          className={`cursor-pointer text-taupe-400 ${gearSpinning ? 'animate-[spin_0.5s_ease-in-out_1]' : ''}`}
        >
          <SettingsIcon />
        </button>
        <button
          onClick={closeMenu}
          className="cursor-pointer rounded-lg p-1 text-taupe-400 hover:bg-taupe-800 hover:text-white"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <ReaderSettingsMenu
        menuOpen={settingsPaneOpen}
        settings={settings}
        saveSettings={saveSettings}
        unsavedSettings={unsavedSettings}
        setUnsavedSettings={setUnsavedSettings}
      />

      <nav className="bg-(--color-background) space-y-4 px-4 z-20" ref={containerRef}>
        <button
          onClick={spin}
          className="cursor-pointer block rounded-lg bg-taupe-900 hover:bg-taupe-800 px-4 py-2.5 text-sm font-medium text-taupe-300 hover:text-white"
        >
          <div className="flex flex-row gap-2">
            <span className="my-auto">I'm feeling lucky</span>
            <Dices />
          </div>
        </button>
        {menu}
      </nav>
    </aside>
  );
}
