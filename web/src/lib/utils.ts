import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shallowEqual<T extends Record<string, unknown>>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => Object.prototype.hasOwnProperty.call(b, key) && Object.is(a[key], b[key]));
}

export type Setter<T> = (x: T) => void;

export const fontOptions = ['font-serif', 'font-sans', 'font-mono'] as const;
export const fontSizes = ['text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'] as const;

export const titlesAndLinks = [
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

export type TitlesAndLinks = typeof titlesAndLinks;
