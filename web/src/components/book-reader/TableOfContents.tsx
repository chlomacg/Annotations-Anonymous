import { Dices } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function TableOfContents({ open, closeMenu }: { open: boolean; closeMenu: () => void }) {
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
    const totalSteps = links.length * 2 + winnerIndex;
    let step = 0;

    const tick = () => {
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
        }, 2900);
        return;
      }

      step += 1;
      // Ease out: start fast, slow down near the end
      const progress = step / totalSteps;
      const delay = 50 + Math.pow(progress, 4) * 240;
      timeoutRef.current = setTimeout(tick, delay);
    };

    tick();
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
      className={`${open ? '' : 'translate-x-full'} overflow-y-auto fixed inset-y-0 right-0 z-70 w-64 transform bg-taupe-900 text-white transition-transform duration-300 ease-in-out`}
    >
      <div className="flex items-center justify-between border-b border-taupe-800 px-6 py-4">
        <span className="text-lg font-bold tracking-wide">Menu</span>
        <button onClick={closeMenu} className="rounded-lg p-1 text-taupe-400 hover:bg-taupe-800 hover:text-white">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="space-y-4 px-4 py-6" ref={containerRef}>
        <button
          onClick={spin}
          className="block rounded-lg bg-taupe-900 hover:bg-taupe-800 px-4 py-2.5 text-sm font-medium text-taupe-300 hover:text-white"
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

const titlesAndLinks = [
  { title: 'Preface', link: 'preface' },
  {
    title: 'Foreword to First Edition',
    link: 'foreword-to-first-edition',
  },
  {
    title: 'Foreword to Second Edition',
    link: 'foreword-to-second-edition',
  },
  {
    title: 'Foreword to Third Edition',
    link: 'foreword-to-third-edition',
  },
  {
    title: 'Foreword to Fourth Edition',
    link: 'foreword-to-fourth-edition',
  },
  { title: 'The Doctor’s Opinion', link: 'the-doctors-opinion' },
  { title: 'Bill’s Story', link: 'bills-story' },
  { title: 'There Is a Solution', link: 'there-is-a-solution' },
  { title: 'More About Alcoholism', link: 'more-about-alcoholism' },
  { title: 'We Agnostics', link: 'we-agnostics' },
  { title: 'How It Works', link: 'how-it-works' },
  { title: 'Into Action', link: 'into-action' },
  { title: 'Working with Others', link: 'working-with-others' },
  { title: 'To Wives', link: 'to-wives' },
  { title: 'The Family Afterward', link: 'the-family-afterward' },
  { title: 'To Employers', link: 'to-employers' },
  { title: 'A Vision for You', link: 'a-vision-for-you' },

  // group/part-i-pioneers-of-aa group-open/part-i-pioneers-of-aa:rotate-180
  [
    { title: 'Part I Pioneers of AA', link: 'part-i-pioneers-of-aa' },
    { title: 'Doctor Bob’s Nightmare', link: 'doctor-bobs-nightmare' },
    {
      title: 'Alcoholic Anonymous Number Three',
      link: 'alcoholic-anonymous-number-three',
    },
    { title: 'Gratitude in Action', link: 'gratitude-in-action' },
    { title: 'Women Suffer Too', link: 'women-suffer-too' },
    { title: 'Our Southern Friend', link: 'our-southern-friend' },
    { title: 'The Vicious Cycle', link: 'the-vicious-cycle' },
    { title: 'Jim’s Story', link: 'jims-story' },
    {
      title: 'The Man Who Mastered Fear',
      link: 'the-man-who-mastered-fear',
    },
    { title: 'He Sold Himself Short', link: 'he-sold-himself-short' },
    {
      title: 'The Keys of the Kingdom',
      link: 'the-keys-of-the-kingdom',
    },
  ],

  // group/part-ii-they-stopped-in-time group-open/part-ii-they-stopped-in-time:rotate-180
  [
    {
      title: 'Part II They Stopped in Time',
      link: 'part-ii-they-stopped-in-time',
    },
    { title: 'The Missing Link', link: 'the-missing-link' },
    { title: 'Fear of Fear', link: 'fear-of-fear' },
    {
      title: 'The Housewife Who Drank at Home',
      link: 'the-housewife-who-drank-at-home',
    },
    {
      title: 'Physician, Heal Thyself!',
      link: 'physician-heal-thyself',
    },
    { title: 'My Chance to Live', link: 'my-chance-to-live' },
    { title: 'Student of Life', link: 'student-of-life' },
    {
      title: 'Crossing the River of Denial',
      link: 'crossing-the-river-of-denial',
    },
    {
      title: 'Because I’m an Alcoholic',
      link: 'because-im-an-alcoholic',
    },
    {
      title: 'It Might Have Been Worse',
      link: 'it-might-have-been-worse',
    },
    { title: 'Tightrope', link: 'tightrope' },
    { title: 'Flooded with Feeling', link: 'flooded-with-feeling' },
    { title: 'Winner Takes All', link: 'winner-takes-all' },
    { title: 'Me an Alcoholic?', link: 'me-an-alcoholic' },
    { title: 'The Perpetual Quest', link: 'the-perpetual-quest' },
    { title: 'A Drunk, Like You', link: 'a-drunk-like-you' },
    {
      title: 'Acceptance Was the Answer',
      link: 'acceptance-was-the-answer',
    },
    { title: 'Window of Opportunity', link: 'window-of-opportunity' },
  ],

  // group/part-iii-they-lost-nearly-all group-open/part-iii-they-lost-nearly-all:rotate-180
  [
    {
      title: 'Part III They Lost Nearly All',
      link: 'part-iii-they-lost-nearly-all',
    },
    {
      title: 'My Bottle, My Resentments, and Me',
      link: 'my-bottle-my-resentments-and-me',
    },
    { title: 'He Lived only to Drink', link: 'he-lived-only-to-drink' },
    { title: 'Safe Haven', link: 'safe-haven' },
    { title: 'Listening to the Wind', link: 'listening-to-the-wind' },
    { title: 'Twice Gifted', link: 'twice-gifted' },
    { title: 'Building a New Life', link: 'building-a-new-life' },
    { title: 'On the Move', link: 'on-the-move' },
    { title: 'A Vision of Recovery', link: 'a-vision-of-recovery' },
    { title: 'Gutter Bravado', link: 'gutter-bravado' },
    { title: 'Empty on the Inside', link: 'empty-on-the-inside' },
    { title: 'Grounded', link: 'grounded' },
    { title: 'Another Chance', link: 'another-chance' },
    { title: 'A Late Start', link: 'a-late-start' },
    { title: 'Freedom From Bondage', link: 'freedom-from-bondage' },
    {
      title: 'AA Taught Him to Handle Sobriety',
      link: 'aa-taught-him-to-handle-sobriety',
    },
  ],
  // group/appendices group-open/appendices:rotate-180
  [
    { title: 'Appendices', link: 'appendices' },
    { title: 'The AA Tradition', link: 'the-aa-tradition' },
    { title: 'The Twelve Traditions', link: 'the-twelve-traditions' },
    {
      title: 'Twelve Traditions, Long Form',
      link: 'twelve-traditions-long-form',
    },
    { title: 'Spiritual Experience', link: 'spiritual-experience' },
    { title: 'The Medical View on AA', link: 'the-medical-view-on-aa' },
    { title: 'The Lasker Award', link: 'the-lasker-award' },
    {
      title: 'The Religious View on AA',
      link: 'the-religious-view-on-aa',
    },
    {
      title: 'How to Get in Touch with AA',
      link: 'how-to-get-in-touch-with-aa',
    },
    {
      title: 'The Twelve Concepts (Short Form)',
      link: 'the-twelve-concepts-short-form',
    },
  ],
];

type TitlesAndLinks = typeof titlesAndLinks;
