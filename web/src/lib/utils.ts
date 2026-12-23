import { clsx, type ClassValue } from 'clsx';
import { isValidElement, type Dispatch, type ReactNode, type SetStateAction } from 'react';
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

export function takeUntil<T>(array: T[], predicate: (x: T) => boolean) {
  const stopIndex = array.findIndex(predicate);
  return stopIndex === -1 ? [...array] : array.slice(0, stopIndex);
}

export function extractText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join(' ');
  }
  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children) {
    return extractText(node.props.children);
  }
  return '';
}

export function countWords(node: ReactNode): number {
  const text = extractText(node).trim();
  return text ? text.split(/\s+/).length : 0;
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

export type ChapterId = keyof typeof cumulativeWordCountsByChapter;

export const cumulativeWordCountsByChapter = {
  preface: [62, 158, 254, 305, 393, 479],
  'foreword-to-first-edition': [17, 116, 174, 201, 219, 277, 311, 321, 323],
  'foreword-to-second-edition': [
    13, 69, 194, 362, 446, 541, 629, 710, 788, 921, 1038, 1142, 1292, 1359, 1471, 1533, 1567, 1618, 1730,
  ],
  'foreword-to-third-edition': [33, 100, 170, 213],
  'foreword-to-fourth-edition': [54, 123, 250, 258, 351],
  'the-doctors-opinion': [
    70, 75, 86, 118, 187, 205, 249, 259, 262, 266, 397, 445, 505, 508, 528, 552, 582, 638, 671, 767, 797, 886, 928,
    1028, 1170, 1236, 1270, 1353, 1454, 1479, 1534, 1613, 1637, 1706, 1738, 1754, 1930, 2035, 2071, 2115, 2137, 2141,
  ],
  'bills-story': [
    92, 116, 140, 203, 340, 484, 625, 706, 766, 868, 994, 1060, 1131, 1234, 1256, 1299, 1346, 1404, 1486, 1611, 1766,
    1833, 1911, 2000, 2088, 2125, 2236, 2301, 2422, 2445, 2469, 2489, 2540, 2593, 2627, 2726, 2736, 2853, 2890, 2933,
    3006, 3084, 3116, 3172, 3195, 3288, 3308, 3336, 3394, 3434, 3501, 3523, 3595, 3656, 3728, 3787, 3818, 3890, 3916,
    3963, 4006, 4109, 4234, 4397, 4435, 4480, 4524, 4529, 4534, 4543,
  ],
  'there-is-a-solution': [
    28, 163, 215, 315, 334, 377, 419, 519, 610, 685, 725, 830, 901, 938, 1032, 1070, 1095, 1174, 1221, 1526, 1550, 1612,
    1658, 1723, 1861, 1953, 1994, 2059, 2121, 2188, 2271, 2338, 2452, 2529, 2620, 2625, 2746, 2794, 2851, 2896, 2924,
    2973, 3106, 3156, 3162, 3191, 3242, 3363, 3417, 3463, 3480, 3527, 3588,
  ],
  'more-about-alcoholism': [
    87, 126, 212, 300, 379, 483, 555, 629, 843, 948, 1036, 1124, 1255, 1362, 1436, 1458, 1514, 1604, 1722, 1899, 1985,
    2038, 2059, 2090, 2184, 2267, 2403, 2495, 2555, 2634, 2725, 2977, 3056, 3178, 3294, 3454, 3641, 3735, 3830, 3905,
    3945, 4071, 4113,
  ],
  'we-agnostics': [
    72, 126, 214, 301, 340, 457, 623, 691, 809, 921, 995, 1091, 1214, 1224, 1254, 1325, 1377, 1506, 1551, 1654, 1717,
    1785, 1836, 2011, 2120, 2243, 2327, 2424, 2460, 2526, 2639, 2683, 2785, 2869, 3002, 3097, 3132, 3177, 3243, 3316,
    3372, 3411, 3478, 3567, 3660, 3728, 3758, 3795, 3806,
  ],
  'how-it-works': [
    110, 160, 221, 257, 277, 291, 494, 561, 583, 613, 652, 810, 975, 1078, 1147, 1260, 1337, 1449, 1553, 1630, 1711,
    1788, 1832, 1936, 1965, 1973, 2074, 2180, 2275, 2311, 2389, 2476, 2525, 2617, 2706, 2780, 2854, 2944, 3119, 3170,
    3240, 3314, 3355, 3456, 3524, 3610, 3683,
  ],
  'into-action': [
    117, 319, 370, 445, 521, 636, 732, 840, 913, 1020, 1130, 1197, 1266, 1389, 1582, 1716, 1806, 1889, 2003, 2118, 2194,
    2294, 2381, 2417, 2486, 2548, 2648, 2805, 2952, 2997, 3087, 3186, 3271, 3364, 3436, 3525, 3674, 3701, 3826, 3978,
    4092, 4155, 4211, 4329, 4406, 4546, 4643, 4732, 4823, 4847, 4872,
  ],
  'working-with-others': [
    56, 122, 223, 279, 348, 496, 577, 640, 708, 841, 933, 1052, 1264, 1314, 1487, 1689, 1770, 1912, 1961, 2021, 2087,
    2217, 2292, 2405, 2573, 2603, 2671, 2743, 2852, 2881, 3056, 3131, 3243, 3318, 3394, 3491, 3543, 3632, 3708, 3767,
    3820, 3937, 4075, 4136, 4204, 4300, 4344, 4369,
  ],
  'to-wives': [
    52, 82, 141, 189, 250, 316, 398, 472, 532, 563, 586, 641, 735, 785, 877, 919, 1043, 1101, 1213, 1255, 1358, 1371,
    1494, 1678, 1796, 1886, 1987, 2027, 2104, 2179, 2264, 2360, 2397, 2464, 2522, 2594, 2700, 2838, 2880, 3023, 3096,
    3124, 3201, 3244, 3323, 3381, 3491, 3600, 3685, 3809, 3883, 3949, 4055, 4139, 4221, 4287, 4434, 4604, 4720, 4840,
    4876, 4985, 5059, 5079, 5187,
  ],
  'the-family-afterward': [
    124, 166, 251, 320, 411, 466, 552, 621, 738, 884, 964, 1065, 1137, 1274, 1372, 1485, 1554, 1619, 1693, 1826, 1939,
    2049, 2137, 2218, 2329, 2444, 2522, 2647, 2725, 2820, 2958, 3091, 3135, 3236, 3307, 3395, 3479, 3569, 3647, 3710,
    3756, 3846, 3917, 3928, 3931, 3935, 3938,
  ],
  'to-employers': [
    51, 139, 223, 286, 346, 439, 558, 676, 809, 851, 918, 1070, 1104, 1189, 1291, 1348, 1442, 1612, 1637, 1698, 1740,
    1845, 1904, 1988, 2149, 2224, 2290, 2401, 2443, 2489, 2572, 2623, 2711, 2755, 2819, 2922, 3028, 3111, 3231, 3303,
    3404, 3529, 3601, 3646, 3733, 3864, 3962, 4007, 4069, 4116, 4134,
  ],
  'a-vision-for-you': [
    11, 102, 187, 316, 370, 428, 443, 554, 634, 703, 777, 849, 888, 964, 1049, 1115, 1201, 1314, 1373, 1403, 1472, 1516,
    1564, 1625, 1670, 1698, 1731, 1743, 1790, 1816, 1855, 1928, 1947, 1987, 2033, 2087, 2143, 2183, 2307, 2348, 2490,
    2596, 2682, 2799, 2891, 2953, 3071, 3159, 3162, 3274, 3370, 3401, 3428, 3484, 3589, 3647, 3729, 3779, 3872, 3932,
    3942, 3962,
  ],
  '': [7, 27, 29, 38, 42, 44, 52, 60, 62, 71, 79],
  'pioneers-of-aa': [74],
  'doctor-bobs-nightmare': [
    85, 218, 250, 274, 351, 515, 588, 696, 851, 911, 996, 1045, 1108, 1209, 1297, 1410, 1634, 1831, 1844, 2002, 2140,
    2308, 2402, 2501, 2724, 2743, 2915, 2968, 2994, 3045, 3151, 3262, 3270,
  ],
  'alcoholic-anonymous-number-three': [
    28, 76, 138, 204, 332, 447, 507, 641, 694, 724, 807, 895, 1042, 1070, 1167, 1312, 1461, 1546, 1693, 1907, 1994,
    2033, 2062, 2144, 2199, 2273, 2291, 2318, 2348, 2421, 2463, 2472, 2729, 2895, 3022, 3176, 3264, 3423, 3437,
  ],
  'gratitude-in-action': [
    16, 95, 237, 270, 367, 509, 602, 750, 838, 884, 948, 1061, 1186, 1259, 1341, 1385, 1432, 1517, 1578, 1652, 1682,
    1812, 1865, 1931, 2048,
  ],
  'women-suffer-too': [
    21, 94, 179, 323, 519, 587, 787, 824, 937, 1105, 1171, 1309, 1443, 1597, 1624, 1812, 1923, 2056, 2198, 2268, 2390,
  ],
  'our-southern-friend': [
    18, 120, 171, 214, 246, 352, 375, 452, 507, 562, 598, 681, 752, 833, 895, 938, 1043, 1057, 1091, 1136, 1158, 1186,
    1231, 1284, 1350, 1391, 1506, 1541, 1620, 1745, 1813, 1853, 1866, 1897, 1926, 1941, 2066, 2185, 2214, 2246, 2303,
    2360, 2402, 2442, 2507, 2542, 2599, 2643, 2709, 2767, 2826, 2895, 2929, 3004, 3080, 3155, 3191, 3262, 3275,
  ],
  'the-vicious-cycle': [
    16, 140, 215, 265, 465, 585, 702, 794, 859, 1091, 1345, 1447, 1539, 1727, 1831, 2072, 2191, 2578, 2616, 2979, 3140,
    3269, 3388, 3627, 3702, 3841, 3875,
  ],
  'jims-story': [
    23, 141, 224, 312, 471, 530, 680, 833, 990, 1050, 1217, 1388, 1658, 1727, 1949, 2094, 2197, 2383, 2532, 2709, 2954,
    3115, 3234, 3318, 3636, 3839, 3925, 4098, 4201, 4287, 4297,
  ],
  'the-man-who-mastered-fear': [
    21, 65, 209, 297, 465, 634, 763, 860, 1032, 1179, 1367, 1583, 1680, 1761, 1910, 2073, 2206, 2308, 2417, 2548, 2708,
    2779, 2970, 3049, 3157, 3239, 3416, 3635, 3699,
  ],
  'he-sold-himself-short': [
    25, 69, 114, 215, 298, 415, 635, 847, 903, 993, 1067, 1144, 1230, 1282, 1331, 1367, 1404, 1487, 1535, 1559, 1638,
    1732, 1843, 1933, 2006, 2270, 2308, 2380, 2446, 2513, 2576, 2623, 2704, 2765, 2855,
  ],
  'the-keys-of-the-kingdom': [
    16, 96, 178, 234, 294, 336, 374, 402, 565, 652, 802, 984, 1095, 1222, 1270, 1337, 1374, 1515, 1591, 1722, 1769,
    1866, 1933, 1970, 2015, 2151, 2286, 2350, 2474, 2507, 2538,
  ],
  'they-stopped-in-time': [244],
  'the-missing-link': [
    13, 95, 145, 241, 322, 425, 545, 683, 760, 904, 1005, 1117, 1263, 1379, 1463, 1642, 1800, 1891, 2009, 2101, 2185,
    2309,
  ],
  'fear-of-fear': [23, 92, 205, 429, 513, 646, 701, 799, 914, 1026, 1153, 1247, 1351, 1476, 1631, 1822, 1853],
  'the-housewife-who-drank-at-home': [
    22, 76, 173, 216, 350, 508, 644, 765, 849, 1012, 1124, 1191, 1304, 1424, 1516, 1782, 1827,
  ],
  'physician-heal-thyself': [
    19, 212, 237, 382, 633, 683, 779, 814, 833, 971, 1136, 1378, 1401, 1454, 1566, 1707, 1978, 2094, 2252, 2285, 2364,
    2410, 2415,
  ],
  'my-chance-to-live': [
    15, 94, 158, 230, 308, 375, 430, 479, 562, 654, 737, 798, 875, 940, 1009, 1056, 1161, 1239, 1314, 1362, 1425, 1483,
    1556, 1622, 1683, 1748, 1809, 1959, 2032, 2117, 2191, 2267, 2361, 2462, 2524, 2597, 2698, 2786, 2866, 2922, 2999,
  ],
  'student-of-life': [
    34, 144, 257, 394, 478, 539, 617, 695, 747, 864, 942, 1024, 1126, 1279, 1359, 1491, 1588, 1761, 1877, 2001, 2024,
    2113, 2212, 2302, 2411, 2470, 2542, 2606, 2772,
  ],
  'crossing-the-river-of-denial': [
    22, 83, 185, 300, 384, 490, 582, 712, 797, 937, 1049, 1147, 1248, 1403, 1576, 1720, 1872, 2103, 2255, 2375, 2516,
    2678, 3022,
  ],
  'because-im-an-alcoholic': [
    11, 78, 189, 319, 404, 489, 648, 720, 834, 943, 1036, 1111, 1218, 1306, 1399, 1507, 1574, 1639, 1658, 1705, 1738,
    1807, 1869, 1989, 2070, 2164, 2284, 2364, 2403, 2453, 2630, 2817, 2906,
  ],
  'it-might-have-been-worse': [
    20, 44, 65, 212, 291, 357, 413, 515, 560, 606, 678, 704, 775, 887, 1000, 1056, 1165, 1181, 1274, 1347, 1396, 1482,
    1591, 1664, 1756, 1877, 1927, 1979, 2029, 2099, 2189, 2374, 2471, 2557, 2631, 2724, 2858, 2922, 2955, 3031, 3070,
  ],
  tightrope: [
    19, 101, 218, 297, 394, 508, 595, 717, 822, 933, 1040, 1167, 1270, 1355, 1399, 1508, 1639, 1784, 1886, 2039, 2122,
    2169, 2257, 2379, 2485, 2586, 2686, 2733, 2911,
  ],
  'flooded-with-feeling': [
    14, 74, 122, 201, 259, 345, 442, 501, 589, 654, 731, 793, 852, 921, 994, 1054, 1141, 1211, 1282, 1356, 1408, 1493,
    1564, 1674, 1681,
  ],
  'winner-takes-all': [
    26, 149, 250, 429, 571, 618, 747, 785, 882, 1007, 1094, 1172, 1229, 1343, 1475, 1640, 1733, 1780, 1939, 1984, 2080,
    2160, 2226,
  ],
  'me-an-alcoholic': [
    11, 29, 84, 165, 294, 383, 539, 656, 704, 845, 909, 949, 1027, 1044, 1064, 1111, 1185, 1237, 1292, 1458, 1621, 1715,
  ],
  'the-perpetual-quest': [
    28, 198, 318, 428, 511, 623, 763, 886, 936, 1049, 1123, 1183, 1316, 1455, 1589, 1734, 1822, 1911, 2031, 2213, 2295,
    2413, 2492, 2634, 2755, 2846, 2902, 2991,
  ],
  'a-drunk-like-you': [
    17, 87, 154, 244, 306, 372, 495, 540, 622, 657, 761, 910, 1027, 1084, 1211, 1306, 1365, 1464, 1534, 1758, 1848,
    1887, 2129, 2297, 2339, 2511, 2549, 2651, 2715, 2791, 2829,
  ],
  'acceptance-was-the-answer': [
    23, 131, 239, 301, 413, 457, 562, 623, 751, 865, 967, 1209, 1394, 1485, 1667, 1817, 1911, 2081, 2267, 2424, 2602,
    2776, 2868, 2977, 3069, 3185, 3309, 3433, 3557, 3694, 3777, 3852, 3972, 4045, 4172, 4296, 4352, 4394,
  ],
  'window-of-opportunity': [
    11, 74, 173, 201, 322, 378, 453, 601, 693, 763, 965, 1046, 1140, 1222, 1285, 1329, 1403, 1482, 1614, 1674, 1751,
    1856, 1943, 2102, 2191, 2364, 2464, 2553, 2643, 2746, 2877, 2948, 3016, 3104, 3167,
  ],
  'they-lost-nearly-all': [117],
  'my-bottle-my-resentments-and-me': [
    19, 130, 177, 311, 424, 543, 683, 750, 877, 1002, 1186, 1304, 1437, 1546, 1682, 1799, 1850, 1976, 2135, 2215, 2379,
    2509, 2707, 2798, 2816,
  ],
  'he-lived-only-to-drink': [36, 173, 246, 361, 514, 649, 793, 904, 1091, 1189, 1293, 1360, 1542, 1657, 1751],
  'safe-haven': [
    21, 88, 184, 317, 409, 516, 610, 668, 767, 868, 1009, 1061, 1160, 1205, 1299, 1407, 1590, 1669, 1714, 1741,
  ],
  'listening-to-the-wind': [
    14, 77, 179, 288, 386, 569, 668, 704, 754, 768, 834, 908, 947, 1052, 1116, 1189, 1307, 1362, 1436, 1521, 1597, 1677,
    1775, 1841, 1906, 1966, 2119, 2290, 2484, 2612, 2675, 2708, 2721, 2744, 2789, 2949, 3033, 3095, 3285, 3403, 3500,
  ],
  'twice-gifted': [14, 54, 235, 380, 606, 781, 951, 1068, 1134, 1259, 1394, 1549, 1617, 1756, 1785],
  'building-a-new-life': [
    34, 117, 168, 267, 389, 448, 577, 641, 682, 803, 860, 945, 1026, 1087, 1221, 1273, 1334, 1419, 1578, 1667, 1754,
    1803, 1873, 2012, 2132, 2258, 2334, 2378, 2528, 2677, 2746, 2816, 2899, 2940, 3030, 3081, 3166,
  ],
  'on-the-move': [
    14, 95, 178, 250, 390, 491, 582, 652, 737, 935, 1028, 1159, 1335, 1471, 1565, 1696, 1813, 1965, 2075, 2236, 2289,
    2372, 2479,
  ],
  'a-vision-of-recovery': [
    15, 54, 167, 203, 271, 340, 427, 482, 639, 741, 787, 959, 1047, 1174, 1301, 1364, 1510, 1704, 1814, 1856, 1973,
  ],
  'gutter-bravado': [
    23, 106, 189, 286, 416, 513, 612, 688, 821, 957, 1112, 1173, 1343, 1557, 1741, 1874, 2064, 2222, 2433, 2622, 2694,
    2935, 3022, 3125, 3137,
  ],
  'empty-on-the-inside': [
    19, 110, 219, 361, 512, 617, 707, 807, 926, 1049, 1189, 1272, 1311, 1402, 1537, 1618, 1697, 1832, 1907, 2044, 2116,
    2175, 2310, 2416, 2505, 2583, 2778, 2868, 2965, 3055, 3145,
  ],
  grounded: [
    16, 91, 193, 243, 353, 461, 527, 593, 656, 785, 856, 912, 1015, 1118, 1254, 1313, 1368, 1448, 1583, 1707, 1788,
    1918, 1997, 2041, 2149, 2211, 2255, 2295, 2379, 2457,
  ],
  'another-chance': [25, 51, 119, 216, 290, 365, 490, 573, 697, 884, 961, 1037, 1111, 1187, 1267],
  'a-late-start': [
    24, 176, 275, 399, 580, 747, 838, 991, 1113, 1319, 1405, 1580, 1721, 1827, 1970, 2200, 2274, 2373, 2487, 2667,
  ],
  'freedom-from-bondage': [
    25, 63, 96, 188, 258, 314, 368, 531, 580, 749, 827, 1024, 1085, 1256, 1374, 1496, 1642, 1736, 1909, 2071, 2110,
    2177, 2285, 2370, 2476, 2613, 2696, 2757,
  ],
  'aa-taught-him-to-handle-sobriety': [
    19, 60, 117, 182, 212, 273, 319, 379, 428, 476, 572, 652, 739, 851, 913, 993, 1093, 1142, 1206, 1289, 1348, 1460,
    1526, 1627, 1727, 1787, 1861, 1933, 2032,
  ],
  appendices: [4, 7, 13, 17, 23, 31, 36, 37],
  'the-aa-tradition': [38, 76, 114, 167],
  'the-twelve-traditions': [230],
  'twelve-traditions-long-form': [7, 897],
  'spiritual-experience': [39, 76, 129, 260, 285, 332, 360, 396, 399],
  'the-medical-view-on-aa': [51, 125, 176, 262, 263, 353, 421, 470, 520],
  'the-lasker-award': [16, 112],
  'the-religious-view-on-aa': [10, 85, 162, 186, 247, 262],
  'how-to-get-in-touch-with-aa': [73, 109, 182, 221, 265],
  'the-twelve-concepts-short-form': [55, 71, 492],
};

export type TitlesAndLinks = typeof titlesAndLinks;
