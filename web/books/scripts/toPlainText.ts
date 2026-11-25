import { readdir, writeFile } from 'node:fs/promises';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import convert from 'convert';
import type { TextContent, TextItem } from 'pdfjs-dist/types/src/display/api';

import isWord from 'is-word';
const englishWords = isWord('american-english');

async function main() {
  const mode: string = process.argv[2];
  const dir = 'big-book-pdfs';

  switch (mode) {
    case 'plain-text':
      return makeAllPlainText(dir);
    case 'html':
      if (process.argv.length < 4) {
        console.error('ERROR: Please pass the name of the file to output to!');
        process.exit(1);
      }
      return makeAllHTML(dir, process.argv[3]);
    case 'debug-plaintext-no-print':
      if (process.argv.length < 4) {
        console.error('ERROR: Please pass the name of the file to debug with!');
        process.exit(1);
      }
      return debug(process.argv[3]);
    default:
      console.error(`invalid mode ${mode}`);
  }
}

async function makeAllPlainText(directory: string) {
  const plainText = await processDirectory(
    directory,
    (path) => getTextFromPDF(path).then((text) => convertToPlainText(text, path)),
    'Converted to plain text',
  );

  console.log(plainText.join('\n\n'));
}

async function makeAllHTML(directory: string, outfile: string) {
  const converted: string = await processDirectory(
    directory,
    async (path) => getTextFromPDF(path).then((text) => convertToHTML(text, path)),
    'Converted to html',
  ).then((arr) => arr.join('\n\n\n\n'));

  const output = `<!doctype html>\n
    <html lang="en">\n
    <head>\n
      <meta charset="UTF-8" />\n
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n
      <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n
      <style>
        ol.list-alpha-parentheses li::marker {
          content: "(" counter(list-item, lower-alpha) ")";
        }
      </style>

    </head>\n
    <body class="flex flex-col subpixel-antialiased font-serif bg-taupe-200">\n
      <header id="navbar" class="fixed top-0 left-0 right-0 z-50">
        <div class="max-w-7xl mx-auto px-4 h-12 flex flex-row-reverse justify-between bg-none">
          <button id="menu" class="w-fit lg:hidden p-2 rounded-lg text-taupe-500 bg-taupe-200">
            Menu
          </button>
        </div>
      </header>

      <!-- Backdrop Overlay -->
      <div id="backdrop" class="fixed inset-0 z-30 hidden bg-taupe-900/50 transition-opacity"></div>

      <!-- Slide-in Sidebar -->
      <aside id="sidebar" class="overflow-y-auto fixed inset-y-0 right-0 z-70 w-64 translate-x-full transform bg-taupe-900 text-white transition-transform duration-300 ease-in-out">
        
        <!-- Sidebar Header -->
        <div class="flex items-center justify-between border-b border-taupe-800 px-6 py-4">
          <span class="text-lg font-bold tracking-wide">Menu</span>
          <button id="close-sidebar" class="rounded-lg p-1 text-taupe-400 hover:bg-taupe-800 hover:text-white">
            <!-- Close (X) Icon -->
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
    
        <!-- Navigation Links -->
        <nav class="space-y-4 px-4 py-6">

          <button id="lucky" class="block rounded-lg bg-taupe-800 pl-4 pr-2 py-2.5 text-sm font-medium text-white">I'm feeling lucky</button>
          <div class="block">
            <span>Table of contents</span>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">Preface</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">1st Foreword</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">2nd Foreword</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">3rd Foreword</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">4th Foreword</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">The Doctor's Opinion</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">Bill's Story</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">There is a Solution</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">More About Alcoholism</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">We Agnostics</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">How It Works</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">Into Action</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">Working With Others</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">To Wives</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">The Family Afterward</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">To Employers</a>
              <a href="#" class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">A Vision For You</a>
              
              
              <details class="group/stories rounded-lg bg-taupe-800">
                <summary class="flex px-4 py-2.5 cursor-pointer list-none items-center justify-between font-medium text-taupe-300">
                  <span class="block rounded-lg text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">The Stories:</span>
                  <!-- Rotating chevron icon -->
                  <svg class="h-5 w-5 transition-transform duration-200 group-open/stories:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div class="block ml-2">

                  <details class="group/pioneers rounded-lg bg-taupe-800 py-2.5 px-4">
                    <summary class="flex cursor-pointer list-none items-center justify-between font-medium text-taupe-300">
                      <span class="block rounded-lg text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">Pioneers of AA:</span>
                      <!-- Rotating chevron icon -->
                      <svg class="h-5 w-5 transition-transform duration-200 group-open/pioneers:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>

                    <div class="block ml-2">
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>Doctor Bob's Nightmare</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>Alcoholics Anonymous Number Three</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>Gratitude in Action</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>Women Suffer Too</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>The Vicious Cycle</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>Jim's Story</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>The Man Who Mastered Fear</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>He Sold Himself Short</span>
                      </div>
                      <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                        <span>The Keys of the Kingdom</span>
                      </div>
                    </div>
                  </details>


                  <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                    <span>They Stopped In Time</span>
                  </div>
                  <div class="block rounded-lg px-4 py-2.5 text-sm font-medium text-taupe-300 hover:bg-taupe-800 hover:text-white">
                    <span>They Lost Nearly All</span>
                  </div>
                </div>
              </details>

              
              
              <div class="block">
              </div>


          </div>
        </nav>
      </aside>

      <div class="flex h-[85vh] w-full bg-taupe-200 z-60">
        <h1 class="m-auto md:text-6xl text-5xl font-black font-serif text-center">ALCOHOLICS ANONYMOUS</h1>
      </div>
      <div class="md:max-w-2xl max-w-lg md:px-10 px-4 mx-auto mb-12 lg:wrap-normal wrap-anywhere hyphens-auto">
        ${converted}\n
      </div>

      <script defer>
        document.addEventListener("DOMContentLoaded", () => {
          const navbar = document.getElementById("navbar");
          navbar.classList.add("scrolled");

          const sidebar = document.getElementById("sidebar");
          const backdrop = document.getElementById("backdrop");

          const mobileMenuButton = document.getElementById("menu");
          mobileMenuButton.addEventListener('click', toggleSidebar);

          const closeSidebarButton = document.getElementById("close-sidebar");
          closeSidebarButton.addEventListener('click', toggleSidebar);

          function toggleSidebar() {
            sidebar.classList.toggle('translate-x-full');
            backdrop.classList.toggle('hidden');
            navbar.classList.toggle('hidden');
          }
       });
      </script>
    </body>\n
  </html>\n`;

  console.log('Writing to: ', path.resolve(outfile));
  try {
    await writeFile(`${path.resolve(outfile)}`, output, 'utf8');
  } catch (err) {
    console.error('Error writing to file', err);
  }
}

async function debug(file: string) {
  const currentDir = import.meta.dirname;
  const parentDir = currentDir.slice(0, currentDir.lastIndexOf('/'));
  const fullPath = `${parentDir}/big-book-pdfs/${file}`;

  const out = await getTextFromPDF(fullPath).then((text) => convertToPlainText(text, fullPath));
  console.log(out);
}

async function processDirectory<T>(
  directory: string,
  process: (path: string) => Promise<T>,
  processName: string,
): Promise<T[]> {
  const currentDir = import.meta.dirname;
  const parentDir = currentDir.slice(0, currentDir.lastIndexOf('/'));

  const dir = `${parentDir}/${directory}`;
  const files = await readdir(dir);
  files.sort((a, b) => {
    if (a.startsWith('_') && !b.startsWith('_')) return -1;
    if (!a.startsWith('_') && b.startsWith('_')) return 1;
    return a.localeCompare(b);
  });

  const time1 = new Date();
  const out = await Promise.all(files.map((file) => process(`${dir}/${file}`)));
  const time2 = new Date();

  const elapsed2 = convert(time2.getTime() - time1.getTime(), 'ms').to('best');
  console.error(`${processName} in ${elapsed2.toString()}`);

  return out;
}

type BlockOf<T> = {
  item: T;
  file: string;
  position: Position;
  pageIndex: number;
  lineIndex: number;
};

// The origin is in the bottom-left of the page, so a lower y value means lower on the page.
type Position = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type MarkedLine = {
  contents: TextItem[];
  continuationOfPreviousLine: boolean | 'keep hyphen';
} & LineType;

import type * as LineKind from './lib/lineKind.ts';

type LineType =
  | LineKind.Normal
  | LineKind.Chapter
  | LineKind.Title
  | LineKind.Indented
  | LineKind.BigLetter
  | LineKind.PageNumber
  | LineKind.ListItem
  | LineKind.Footnote;

async function getTextFromPDF(path: string): Promise<TextContent[]> {
  const doc = await pdfjsLib.getDocument(path).promise;
  const docLength = doc.numPages;
  const pageIndices = [...Array(docLength).keys()].map((i) => i + 1);

  return Promise.all(
    pageIndices.map((i) => {
      return doc.getPage(i).then((page) => page.getTextContent());
    }),
  ).then(async (docTexts) => {
    await doc.destroy();
    return docTexts;
  });
}

function positionOf(item: TextItem): Position {
  const { width, height } = item;

  // If we don't add the height the giant letter that starts the chapter goes later than it should
  const y: number = item.transform[5] + height;
  const x: number = item.transform[4];

  return { x, y, width, height };
}

// Fully marks all line and item info
function makeMarkedLines(content: TextContent[], file: string): [BlockOf<MarkedLine>[], string[]] {
  const textItems: BlockOf<TextItem>[] = content.flatMap((c, pageIndex) =>
    c.items
      .filter((item) => 'str' in item)
      // .map((item) => ({ ...item, str: item.str.replaceAll('—', ' — ') }))
      .map((item, lineIndex) => ({
        item,
        position: positionOf(item),
        file,
        pageIndex,
        lineIndex,
      }))
      .sort((a, b) => {
        // there are many lines that are just barely different y values but on the same line, so
        // we use this heuristic.
        const closeEnough = Math.abs(a.position.y - b.position.y) < 0.5;
        // The origin is in the bottom-left of the page, so a lower y value means lower on the page.
        // We want to sort it top to bottom first.
        if (a.position.y < b.position.y) return 1;
        // but a lower x value means closer to the start of the line (left in English). Left-to-right second
        if (closeEnough) return a.position.x - b.position.x;
        // else y(a) > y(b)
        return -1;
      }),
  );

  const lines = getGraphicalLines(textItems);

  const fontNames = Map.groupBy(
    lines.flatMap(({ item }) => item.contents.map(({ str, fontName }) => ({ str, fontName }))),
    ({ str }) => str,
  );

  const stringsByFontName = Map.groupBy(
    lines.flatMap(({ item }) => item.contents.map(({ str, fontName }) => ({ str, fontName }))),
    ({ fontName }) => fontName,
  );

  const italicPhrases = [
    'This is the Foreword as it appeared in the first', // 1st foreword
    'Figures given in this foreword describe the', // 2nd

    ...Array.from({ length: 11 }, (_, i) => `Chapter ${i + 1}`), // Chapters 1-11

    'How Forty-Two Alcoholics', // Personal stories intro pages

    'Dr. Bob and the nine men and women who here tell', // Part I
    'jails. Some were drinking heavily, and there had been occa-', // Part II
    'Others wanted to die.', // Part III

    'recovery depends upon A.A. unity.', // Twelve Traditions
    'Willingness, honesty and open', // Spiritual Experience
    'nominal cost through most A.A. groups or from Box', // Medical view on AA
    'for World Service', // Twelve Concepts
    ['The', 'Living', 'Church'], // The religious view on AA
    'los Doce Pasos',
  ];

  const italicFontNames = italicPhrases
    .map((x) => {
      if (typeof x === 'string') {
        const str = x;
        return fontNames.get(str)?.[0].fontName;
      } else {
        const phrases = x;
        let result = undefined;
        stringsByFontName.forEach((xs, fontName) => {
          if (xs.every(({ str }) => phrases.includes(str))) result = fontName;
        });

        return result;
      }
    })
    .filter((x) => typeof x === 'string');

  markLines(lines);
  markBrokenWords(lines);
  markIndents(lines, italicFontNames);
  markFootnotes(lines);

  return [lines, italicFontNames];
}

import {
  type BodyText,
  type Footnote,
  type FootnoteReference,
  type ParagraphBodyItem,
  type Parsed,
  type Title,
} from './lib/parsedText.ts';
import { parseListNumberOrLetter } from './lib/parseInt.ts';
import path from 'node:path';

function convertToHTML(content: TextContent[], path: string): string {
  const [lines, italicFontNames] = makeMarkedLines(content, path);
  const parsed = parseMarkedLines(lines, italicFontNames);
  const merged = mergeParsedLines(parsed);

  function styled(element: BodyText): string {
    if (element.style.italicized) return `<i class="font-italic">${element.text}</i>`;
    else return element.text;
  }

  const htmlBody = merged
    .map((p) => {
      switch (p.kind) {
        case 'chapter':
          return `<h1 class="mt-6 mb-2 font-bold text-xl mx-auto">${p.text}</h1>`;
        case 'title':
          return `<h1 class="py-2 mb-8 mt-4 font-bold font-sans text-center text-2xl sticky top-0 z-10 bg-taupe-200 border-b-2 border-taupe-600">${p.text}</h1>`;
        case 'centered':
          return `<div class="flex flex-col gap-1">
                    ${p.lines
                      .map(
                        (ps) =>
                          `<p class="mx-auto max-w-md md:indent-6 indent-3">${ps.body
                            .map((pss) => {
                              switch (pss.kind) {
                                case 'text':
                                  return pss.spaceBefore + styled(pss);
                                case 'footnote reference':
                                  return pss.symbol;
                              }
                            })
                            .join('')}</p>`,
                      )
                      .join('</br>')}
                  </div>`;
        case 'footnote':
          return `<p class="mb-2 indent-4 text-lg">${p.symbol}: ${p.body
            .map((ps) => {
              switch (ps.kind) {
                case 'text':
                  return ps.spaceBefore + styled(ps);
                case 'footnote reference':
                  return ps.symbol;
              }
            })
            .join('')}</p>`;
        case 'tombstone doggerel':
          return `<div class="w-fit mx-auto mb-4">
                    <p class="-indent-1.5 text-lg">
                      “Here lies a Hampshire Grenadier</br>
                      Who caught his death</br>
                      Drinking cold small beer.</br>
                      A good soldier is ne’er forgot</br>
                      Whether he dieth by musket</br>
                    </p>
                    <p class="text-center text-lg">
                      Or by pot.”
                    </p>
                  </div>`;
        case 'resentments table':
          return `<table class="divide-y-2 divide-taupe-600 my-4">
                    <thead>
                      <th class="min-w-1/4 py-4"><i class="font-normal font-italic text-base">I’m resentful at:</i></th>
                      <th class="max-w-2xs py-4"><i class="font-normal font-italic text-base">The Cause</i></th>
                      <th class="py-4"><i class="font-normal font-italic text-base">Affects my:</i></th>
                    </thead>
                    <tbody class="table-auto divide-y-2 divide-taupe-600">
                      <tr>
                        <td rowspan="6">Mr. Brown</td>
                        <td rowspan="2" class="max-w-2xs px-4 py-2">His attention to my wife.</td>
                        <td class="py-2">Sex relations.</td>
                      </tr>
                      <tr>
                        <td class="py-2">Self-esteem (fear)</td>
                      </tr>
                      <tr>
                        <td rowspan="2" class="max-w-2xs px-4 py-2">Told my wife of my mistress.</td>
                        <td class="py-2">Sex relations.</td>
                      </tr>
                      <tr>
                        <td class="py-2">Self-esteem (fear)</td>
                      </tr>
                      <tr>
                        <td rowspan="2" class="max-w-2xs px-4 py-2">Brown may get my job at the office.</td>
                        <td class="py-2">Security.</td>
                      </tr>
                      <tr>
                        <td class="py-2">Self-esteem (fear)</td>
                      </tr>

                      <tr>
                        <td rowspan="2">Mrs. Jones</td>
                        <td rowspan="2" class="max-w-2xs px-4 py-4">She's a nut — she snubbed me. She committed her husband for drinking. He's my friend. She's a gossip.</td>
                        <td class="py-2">Personal relationship.</td>
                      </tr>
                      <tr>
                        <td class="py-2">Self-esteem (fear)</td>
                      </tr>


                      <tr>
                        <td rowspan="2">My employer</td>
                        <td rowspan="2" class="max-w-2xs px-4 py-2">Unreasonable — Unjust — Overbearing — Threatens to fire me for drinking and padding my expense account.</td>
                        <td class="py-2">Self-esteem (fear)</td>
                      </tr>
                      <tr>
                        <td class="py-2">Security.</td>
                      </tr>


                      <tr>
                        <td rowspan="2">My wife</td>
                        <td class="max-w-2xs px-4 py-2">Misunderstands and nags. Likes Brown. </td>
                        <td class="py-2">Pride — Personal sex relations</td>
                      </tr>
                      <tr>
                        <td class="max-w-2xs px-4 py-2">Wants house put in her name.</td>
                        <td class="py-2">Security (fear)</td>
                      </tr>
                    </tbody>
                  </table>`;
        case 'paragraph':
          const bigLetter = p.bigLetter ?? '';
          const body = p.body
            .map((ps) => {
              switch (ps.kind) {
                case 'text':
                  return ps.spaceBefore + styled(ps);
                case 'footnote reference':
                  return ps.symbol;
                case 'linebreak':
                  return ' <br class="hidden md:inline" />';
              }
            })
            .join('');
          const [, firstWord] = body.match(/^(\w+)/u) ?? ['', ''];
          const firstTotal = bigLetter + firstWord;
          const space =
            !bigLetter || !firstWord || englishWords.check(firstTotal.toLowerCase()) || englishWords.check(firstTotal)
              ? ''
              : ' ';
          return `<p class="my-${p.singleLine ? 0 : 4} md:${p.indentLevel < 0 ? '-' : ''}indent-${Math.abs(p.indentLevel) * 3} ${p.indentLevel < 0 ? '-' : ''}indent-${Math.abs(p.indentLevel * 1.5)} lg:mx-${(p.baseline ?? 0) * 3} mx-${Math.round((p.baseline ?? 0) * 1.5)} text-lg">${bigLetter}${space}${body}</p>`;
        case 'list':
          return `<ol class="list-${p.listStyle} text-lg py-4 lg:pl-12 pl-8">${p.items
            .map((listItem) => {
              const body = listItem
                .map((bodyItem) => {
                  switch (bodyItem.kind) {
                    case 'text':
                      return bodyItem.spaceBefore + styled(bodyItem);
                    case 'footnote reference':
                      return bodyItem.symbol;
                  }
                })
                .join('');
              return `<li class="pl-4 pb-4">${body}</li>`;
            })
            .join('\n\n')}</ol>`;
      }
    })
    .join('\n\n');

  return `<div>${htmlBody}</div>`;
}

function convertToPlainText(content: TextContent[], path: string): string {
  const [lines, italicFontNames] = makeMarkedLines(content, path);

  const parsed = parseMarkedLines(lines, italicFontNames);

  return parsed
    .map((p) => {
      switch (p.kind) {
        case 'chapter':
          return '\n\n\n' + p.text;
        case 'title':
          return '\n\n' + p.text + '\n\n';
        case 'footnote':
          return (
            `\n\n\n${p.symbol}: ` +
            p.body
              .map((ps) => {
                switch (ps.kind) {
                  case 'text':
                    return ps.spaceBefore + ps.text;
                  case 'footnote reference':
                    return ps.symbol;
                }
              })
              .join('') +
            '\n\n\n\n'
          );
        case 'paragraph':
          const bigLetter = p.bigLetter ?? '';
          const body = p.body
            .map((ps) => {
              switch (ps.kind) {
                case 'text':
                  return ps.spaceBefore + ps.text;
                case 'footnote reference':
                  return ps.symbol;
                case 'linebreak':
                  return '\n';
              }
            })
            .join('');
          const [, firstWord] = body.match(/^(\w+) /u) ?? [, ''];
          const firstTotal = bigLetter + firstWord;
          const space =
            !bigLetter || !firstWord || englishWords.check(firstTotal.toLowerCase()) || englishWords.check(firstTotal)
              ? ''
              : ' ';

          return '\t' + bigLetter + space + body;
        case 'list':
          return p.items
            .map(
              (item, i) =>
                `${i + 1}. ` +
                item
                  .map((ps) => {
                    switch (ps.kind) {
                      case 'text':
                        return ps.spaceBefore + ps.text;
                      case 'footnote reference':
                        return ps.symbol;
                    }
                  })
                  .join(''),
            )
            .join(' ');
      }
    })
    .join('\n');
}

function mergeParsedLines(parsed: Parsed[]): Parsed[] {
  const merged: Parsed[] = [];
  for (let i = 0; i < parsed.length; i++) {
    const current = parsed[i];
    const lastPushed = merged.at(-1);
    if (
      current.kind == 'paragraph' &&
      lastPushed?.kind == 'paragraph' &&
      current.singleLine &&
      ((lastPushed.singleLine && lastPushed.indentLevel > current.indentLevel) ||
        lastPushed.baseline === current.indentLevel)
    ) {
      if (lastPushed.singleLine) {
        lastPushed.body.push({ kind: 'linebreak' }, ...current.body);
        lastPushed.baseline = current.indentLevel;
        lastPushed.indentLevel = lastPushed.indentLevel - lastPushed.baseline;
        lastPushed.singleLine = false;
      } else if (lastPushed.baseline === current.indentLevel) {
        lastPushed.body.push({ kind: 'linebreak' }, ...current.body);
      }
    } else {
      merged.push(current);
    }
  }

  return merged;
}

// lets not print the title of the book randomly
// 'To wives' in the title has an asterisk, so print that one but not the subsequent page headers
const printedTitles: string[] = [
  'ALCOHOLICS ANONYMOUS',
  'TO HANDLE SOBRIETY',
  'ALCOHOLIC ANONYMOUS NUMBER THREE',
  'THE HOUSEWIFE WHO DRANK AT HOME',
];

const titlesAlwaysPrinted: string[] = [
  'PART I',
  'PIONEERS OF A.A.',
  'PART II',
  'THEY STOPPED IN TIME',
  'PART III',
  'THEY LOST NEARLY ALL',
];

function parseMarkedLines(lines: BlockOf<MarkedLine>[], italicFontNames: string[]): Parsed[] {
  type Context = {
    lineLastSeen?: BlockOf<MarkedLine>;
    blockCurrentlyIn?: Exclude<Parsed, Footnote>; // Usually gonna be a paragraph, could be a list
    footnoteCurrentlyIn?: Footnote; // footnotes often interrupt paragraphs
    titleToPush?: { title: Title; page: number };
  };
  const context: Context = {};

  const parsed: Parsed[] = [];

  function pushContext(currentPage: number) {
    if (context.titleToPush !== undefined) {
      parsed.push(context.titleToPush.title);
      context.titleToPush = undefined;
    }
    if (context.blockCurrentlyIn !== undefined) {
      parsed.push(context.blockCurrentlyIn);
      context.blockCurrentlyIn = undefined;
    }
    if (context.footnoteCurrentlyIn && context.footnoteCurrentlyIn.pageIndex !== currentPage) {
      parsed.push(context.footnoteCurrentlyIn);
      context.footnoteCurrentlyIn = undefined;
    }
  }

  let skipping = false;

  lines.forEach((line) => {
    // we dont like these guys very much.
    if (['page number'].includes(line.item.kind)) return;

    while (line.item.contents.at(0)?.str.length == 0) line.item.contents = line.item.contents.slice(1);
    if (line.item.contents.length == 0) return;

    let currBlock = context.blockCurrentlyIn;

    const enteringList = line.item.kind === 'list item' && currBlock?.kind !== 'list';
    const leavingList =
      currBlock?.kind === 'list' &&
      line.item.kind !== 'list item' &&
      line.item.kind !== 'normal' &&
      (line.item.kind !== 'indented' || line.item.centered || line.item.indentLevel <= 2);
    const enteringBlockQuote =
      currBlock?.kind !== 'list' &&
      line.item.kind === 'indented' &&
      ((line.item.centered && currBlock?.kind !== 'centered') || (!line.item.centered && line.item.indentLevel > 2));
    const enteringCenteredText = currBlock?.kind !== 'centered' && line.item.kind === 'indented' && line.item.centered;
    const leavingCenteredText =
      currBlock?.kind === 'centered' && (line.item.kind !== 'indented' || !line.item.centered);
    const leavingParagraph =
      currBlock?.kind === 'paragraph' &&
      line.item.kind === 'indented' &&
      currBlock.baseline !== undefined &&
      line.item.indentLevel !== currBlock.baseline;
    const isFootnoteSymbol =
      ['indented', 'normal'].includes(line.item.kind) && line.item.contents.map((i) => i.str).join('') === '*';

    const pushLastBlock: boolean =
      line.item.kind !== 'title' &&
      !isFootnoteSymbol &&
      (['big letter', 'chapter'].includes(line.item.kind) ||
        enteringList ||
        leavingList ||
        leavingParagraph ||
        enteringCenteredText ||
        leavingCenteredText ||
        enteringBlockQuote ||
        (line.item.kind === 'normal' &&
          currBlock?.kind !== 'paragraph' &&
          currBlock?.kind !== 'list' &&
          !context.footnoteCurrentlyIn));

    if (pushLastBlock) pushContext(line.pageIndex);
    currBlock = context.blockCurrentlyIn;

    const enteringTombstoneDoggerel = context.lineLastSeen?.item.contents
      .map((i) => i.str)
      .join(' ')
      .includes('doggerel on an old tombstone');
    const leavingTombstoneDoggerel = line.item.contents
      .map((i) => i.str)
      .join(' ')
      .startsWith('Ominous warning');

    const enteringResentmentsTable = context.lineLastSeen?.item.contents
      .map((i) => i.str)
      .join(' ')
      .startsWith('We were usually as definite as this example');
    const leavingResentmentsTable = line.item.contents
      .map((i) => i.str)
      .join(' ')
      .startsWith('We went back through our lives');

    if (enteringResentmentsTable || enteringTombstoneDoggerel) {
      skipping = true;
      pushContext(context.lineLastSeen!.pageIndex);
    }

    if (skipping) {
      if (leavingResentmentsTable) {
        skipping = false;
        parsed.push({ kind: 'resentments table' });
      } else if (leavingTombstoneDoggerel) {
        skipping = false;
        parsed.push({ kind: 'tombstone doggerel' });
      } else return;
    }

    switch (line.item.kind) {
      case 'big letter':
        const afterBig = line.item.contents.slice(1);
        const body = flattenLine(afterBig, line.pageIndex, italicFontNames);
        // TODO: add indent level detection
        context.blockCurrentlyIn = {
          kind: 'paragraph',
          bigLetter: line.item.contents[0].str,
          indentLevel: 2,
          singleLine: false,
          body,
        };

        break;

      case 'list item':
        function detectListStyle(marker: string) {
          if (marker.charAt(0) == '(') marker = marker.slice(1);
          switch (marker.charAt(0)) {
            case 'a':
              return 'alpha-parentheses';
            case 'i':
              return '[lower-roman]';
            case 'I':
              return '[upper-roman]';
            case '1':
            default:
              return 'decimal';
          }
        }

        if (context.blockCurrentlyIn?.kind !== 'list')
          context.blockCurrentlyIn = { kind: 'list', items: [], listStyle: detectListStyle(line.item.number[0]) };

        if (line.item.continuationOfPreviousLine && context.blockCurrentlyIn.items.length > 0) {
          const lastItem = context.blockCurrentlyIn.items.pop()!;
          const lastInLastItem = lastItem.pop()!;

          lastItem.push(...joinLines(lastInLastItem, line, italicFontNames));
          context.blockCurrentlyIn.items.push(lastItem);
        } else if (line.item.continuationOfPreviousLine && context.blockCurrentlyIn.items.length == 0) {
          console.error(
            `WARNING: Context empty in file ${line.file}, page ${line.pageIndex} but the following line is continuing a previous line:`,
          );
          console.error(
            `${flattenLine(line.item.contents, line.pageIndex, italicFontNames!).map((v) => (v.kind == 'text' ? v.text : v.kind == 'footnote reference' ? v.symbol : ''))}`,
          );
          console.error('Skipping this line during parsing.');
        } else {
          const [numberStr] = line.item.number;

          function skip() {
            while (line.item.contents[0].str.length == 0) line.item.contents = line.item.contents.slice(1);
            line.item.contents[0].str = line.item.contents[0].str.substring(1);
            while (line.item.contents[0].str.length == 0) line.item.contents = line.item.contents.slice(1);
          }

          for (let i = 0; i < numberStr.length; i++)
            if (line.item.contents[0].str.charAt(0) == numberStr.charAt(i)) {
              skip();
            } else {
              console.error('???????/: c=', line.item.contents[0].str.charAt(0), "| n='" + numberStr.charAt(i) + "'");
            }

          context.blockCurrentlyIn.items.push(flattenLine(line.item.contents, line.pageIndex, italicFontNames));
        }
        break;

      case 'footnote':
        context.footnoteCurrentlyIn = {
          kind: 'footnote',
          symbol: line.item.symbol,
          pageIndex: line.pageIndex,
          body: flattenLine(line.item.contents.slice(1), line.pageIndex, italicFontNames),
        };
        break;
      case 'chapter':
        parsed.push({ kind: 'chapter', text: `Chapter ${line.item.chapter}` });
        break;
      case 'title':
        const currentTitle = line.item.title;
        const alreadyPrinted = printedTitles.includes(currentTitle);
        if (!alreadyPrinted || titlesAlwaysPrinted.includes(currentTitle)) {
          if (context.titleToPush === undefined) {
            pushContext(context.lineLastSeen?.pageIndex ?? line.pageIndex);
            context.titleToPush = {
              title: {
                kind: 'title',
                text: normalizeText(currentTitle),
              },
              page: line.pageIndex,
            };
          } else context.titleToPush.title.text += ' ' + normalizeText(currentTitle);

          printedTitles.push(currentTitle);
        }
        break;

      case 'indented':
        if (line.item.centered && currBlock?.kind === 'centered') {
          const lastItem = currBlock.lines.at(-1);
          const isSecondLine = lastItem && lastItem.baseline === undefined;
          if (isSecondLine || lastItem?.baseline === line.item.indentLevel) {
            const lastItemOfLast = lastItem!.body.pop()!;
            lastItem!.body.push(...joinLines(lastItemOfLast, line, italicFontNames));
            if (isSecondLine) lastItem!.baseline = line.item.indentLevel;
          } else {
            const body = flattenLine(line.item.contents, line.pageIndex, italicFontNames);
            currBlock.lines.push({ body, indent: line.item.indentLevel });
          }
        } else if (line.item.centered) {
          context.blockCurrentlyIn = {
            kind: 'centered',
            lines: [
              { body: flattenLine(line.item.contents, line.pageIndex, italicFontNames), indent: line.item.indentLevel },
            ],
          };
        } else if (currBlock?.kind == 'list') {
          const lastItemofLastItem = currBlock.items.at(-1)!.pop()!;

          currBlock.items.at(-1)!.push(...joinLines(lastItemofLastItem, line, italicFontNames));
        } else if (context.footnoteCurrentlyIn?.pageIndex == line.pageIndex) {
          const lastItem = context.footnoteCurrentlyIn.body.pop()!;

          context.footnoteCurrentlyIn.body.push(...joinLines(lastItem, line, italicFontNames));
        } else if (isFootnoteSymbol && currBlock?.kind === 'paragraph') {
          currBlock.body.push({ kind: 'footnote reference', symbol: '*', pageOfReferencedFootnote: line.pageIndex });
        } else if (line.item.continuationOfPreviousLine && currBlock?.kind == 'paragraph') {
          const lastItem = currBlock.body.pop()!;

          const [first, ...rest] = joinLines(lastItem, line, italicFontNames, true);

          currBlock.body.push(first);
          pushContext(line.pageIndex);

          context.blockCurrentlyIn = {
            kind: 'paragraph',
            indentLevel: line.item.indentLevel,
            singleLine: true,
            body: rest,
          };
        } else {
          pushContext(line.pageIndex);
          context.blockCurrentlyIn = {
            kind: 'paragraph',
            indentLevel: line.item.indentLevel,
            singleLine: true,
            body: [...flattenLine(line.item.contents, line.pageIndex, italicFontNames)],
          };
        }
        break;
      case 'normal':
        const currFootnote = context.footnoteCurrentlyIn;

        if (currFootnote?.pageIndex == line.pageIndex) {
          const lastItem = currFootnote.body.pop()!;

          currFootnote.body.push(...joinLines(lastItem, line, italicFontNames));
        } else if (currBlock?.kind == 'paragraph') {
          if (currBlock.body.at(-1)?.kind == 'text') {
            const lastItem = currBlock.body.pop()!;

            currBlock.singleLine = false;
            currBlock.body.push(...joinLines(lastItem, line, italicFontNames));
          } else {
            currBlock.singleLine = false;
            currBlock.body.push(...flattenLine(line.item.contents, line.pageIndex, italicFontNames));
          }
        } else if (currBlock?.kind == 'list' && currBlock.items.at(-1)?.at(-1)?.kind == 'text') {
          const lastItemofLastItem = currBlock.items.at(-1)!.pop()!;

          currBlock.items.at(-1)!.push(...joinLines(lastItemofLastItem, line, italicFontNames));
        } else if (currBlock === undefined) {
          context.blockCurrentlyIn = {
            kind: 'paragraph',
            indentLevel: 0,
            singleLine: true,
            body: [...flattenLine(line.item.contents, line.pageIndex, italicFontNames)],
          };
        } else {
          console.error(
            `ERROR during parsing: blockKind = ${currBlock?.kind} | line: ${line.item.contents.map(({ str }) => str).join(' ')}`,
          );
        }
        break;
    }
    context.lineLastSeen = line;
  });

  // + 1 so that the footnote gets pushed for sure
  pushContext(context.lineLastSeen!.pageIndex + 1);

  return parsed;
}

function joinLines(
  lastItem: ParagraphBodyItem,
  nextLine: BlockOf<MarkedLine>,
  italicFontNames: string[],
  preserveLineBreak = false,
): ParagraphBodyItem[] {
  const nextFlattened = flattenLine(nextLine.item.contents, nextLine.pageIndex, italicFontNames!);
  const firstOfNextItalicized = nextFlattened[0].kind == 'text' && nextFlattened[0].style.italicized;

  if (lastItem.kind !== 'text' || lastItem.style.italicized !== firstOfNextItalicized)
    return [lastItem, ...nextFlattened];

  let { text } = lastItem;

  const continuation = nextLine.item.continuationOfPreviousLine;

  const firstElement = nextFlattened.at(0);
  const afterFirstElement = nextFlattened.slice(1);

  const [, firstWord, afterFirstWord] = firstElement?.['text' as keyof ParagraphBodyItem].match(
    /^([\w\p{P}]+) *(.*)/u,
  ) ?? ['', '', ''];

  switch (continuation) {
    case true:
      // remove hyphen, if present
      text = text.replace(/-$/, '');
      text = text.replace(/ *$/, '');
      break;
    case 'keep hyphen':
      text += '-';
      break;
    case false:
      if (text.length > 0) text += ' ';
      break;
  }

  const space = firstWord && afterFirstWord ? ' ' : '';
  const style = lastItem.style;
  const { spaceBefore } = lastItem;

  if (preserveLineBreak) {
    if (continuation) {
      text += firstWord;
      return [
        { kind: 'text', text, style, spaceBefore },
        { kind: 'text', text: afterFirstWord, style, spaceBefore: ' ' },
        ...afterFirstElement,
      ];
    } else {
      const secondText = firstWord + space + afterFirstWord;
      return [
        { kind: 'text', text, style, spaceBefore },
        { kind: 'text', text: secondText, style, spaceBefore: ' ' },
        ...afterFirstElement,
      ];
    }
  } else {
    text += firstWord + space + afterFirstWord;
    return [{ kind: 'text', text, style, spaceBefore }, ...afterFirstElement];
  }
}

function flattenLine(
  line: TextItem[],
  pageNumber: number,
  italicFontNames: string[],
): (BodyText | FootnoteReference)[] {
  let last: TextItem | undefined = undefined;
  const flattened: (BodyText | FootnoteReference)[] = [];
  for (let i = 0; i < line.length; i++) {
    const { x } = positionOf(line[i]);
    const lastPosition = last && positionOf(last);

    const spaceBeforeCurrent = lastPosition ? x - lastPosition.x - lastPosition.width : 0;

    const spaceToAdd = spaceBeforeCurrent > 2 || line[i].str.startsWith('—') ? ' ' : '';

    if (isFootnoteSymbol(line[i].str)) {
      flattened.push({ kind: 'footnote reference', symbol: line[i].str, pageOfReferencedFootnote: pageNumber });
    } else {
      const currentIsItalic = italicFontNames.includes(line[i].fontName) && line[i].str !== 'W';

      const lastFlattened = flattened.at(-1);
      const addLastStr =
        lastFlattened !== undefined &&
        lastFlattened.kind === 'text' &&
        lastFlattened?.style.italicized === currentIsItalic;

      if (addLastStr) flattened.pop();
      const merged = addLastStr ? lastFlattened.text + spaceToAdd + line[i].str : line[i].str;

      // emdashes are often in the middle of TextItems, so we do this hacky nonsense
      const text = normalizeText(merged);

      const style = { italicized: currentIsItalic };

      flattened.push({
        kind: 'text',
        text,
        style,
        spaceBefore: addLastStr ? lastFlattened.spaceBefore : spaceToAdd,
      });
    }

    last = line[i];
  }

  return flattened;
}

const footnoteSymbols = ['*'];

function isFootnoteSymbol(s: string): boolean {
  return footnoteSymbols.includes(s);
}

// Returns an array of the lines that are graphically represented. The lines do not
// merge the words split across line breaks, and the lines do not contain empty TextItems.
function getGraphicalLines(document: BlockOf<TextItem>[]): BlockOf<MarkedLine>[] {
  const lines: BlockOf<MarkedLine>[] = [];
  let currentLine: BlockOf<MarkedLine> | undefined = undefined;

  for (let i = 0; i < document.length; i++) {
    const current = document[i];
    const next = document.at(i + 1);

    // Skip empty blocks always
    if (current.item.str.trim().length == 0) continue;

    if (currentLine == undefined) {
      currentLine = {
        ...current,
        item: { contents: [], kind: 'normal', continuationOfPreviousLine: false },
      };
    }

    currentLine.item.contents.push(current.item);

    // Big letters (The type that start a chapter) always begin a line, but have a lower y value than the line they begin
    const currentItemIsBigLetter = current.item.str.length == 1 && current.position.height > 20;

    const currentBaseline = current.position.y + current.position.height;
    const nextBaseline = next && next.position.y + next.position.height;

    // if this is the last line, the end of a line, or the next item is after a line/page break
    if (
      !currentItemIsBigLetter &&
      // @ts-expect-error  nextBaseline cannot be undefined, we checked if next is undefined, tsc just doesn't see the correlation
      (next == undefined || Math.abs(currentBaseline - nextBaseline) > 1 || next.pageIndex > current.pageIndex)
    ) {
      lines.push(currentLine);
      currentLine = undefined;
    }
  }

  return lines;
}

// a generic helper function to convert an array of tuples to a record
function makeRecord<const T extends readonly (readonly [PropertyKey, unknown])[]>(tuples: T) {
  return Object.fromEntries(tuples) as {
    [K in T[number][0]]: Extract<T[number], readonly [K, unknown]>[1];
  };
}

const titles = makeRecord(
  [
    'Alcoholics Anonymous',
    'The Doctor’s Opinion',
    'Title Page',
    'Copyright Information',
    'Preface',
    'Foreword to First Edition',
    'Foreword to Second Edition',
    'Foreword to Third Edition',
    'Foreword to Fourth Edition',
    'The Doctors Opinion',
    'Bill’s Story',
    'There is a Solution',
    'More About Alcoholism',
    'We Agnostics',
    'How It Works',
    'Into Action',
    'Working With Others',
    'To Wives *',
    'To Wives',
    'The Family Afterward',
    'To Employers',
    'A Vision For You',
    'Personal Stories',
    'How Forty-Two Alcoholics Recovered From Their Malady',

    'PART I',
    'PIONEERS OF A.A.',
    'DOCTOR BOB’S NIGHTMARE',
    'ALCOHOLIC ANONYMOUS',
    'NUMBER THREE',
    'ALCOHOLIC ANONYMOUS NUMBER THREE',
    'GRATITUDE IN ACTION',
    'WOMEN SUFFER TOO',
    'OUR SOUTHERN FRIEND',
    'THE VICIOUS CYCLE',
    'JIM’S STORY',
    'THE MAN WHO MASTERED FEAR',
    'HE SOLD HIMSELF SHORT',
    'THE KEYS OF THE KINGDOM',

    'PART II',
    'THEY STOPPED IN TIME',
    'THE MISSING LINK',
    'FEAR OF FEAR',
    'THE HOUSEWIFE WHO DRANK',
    'AT HOME',
    'THE HOUSEWIFE WHO DRANK AT HOME',
    'PHYSICIAN, HEAL THYSELF!',
    'MY CHANCE TO LIVE',
    'STUDENT OF LIFE',
    'CROSSING THE RIVER OF DENIAL',
    'BECAUSE I’M AN ALCOHOLIC',
    'IT MIGHT HAVE BEEN WORSE',
    'TIGHTROPE',
    'FLOODED WITH FEELING',
    'WINNER TAKES ALL',
    'ME AN ALCOHOLIC?',
    'THE PERPETUAL QUEST',
    'A DRUNK, LIKE YOU',
    'ACCEPTANCE WAS THE ANSWER',
    'WINDOW OF OPPORTUNITY',

    'PART III',
    'THEY LOST NEARLY ALL',
    'MY BOTTLE, MY RESENTMENTS,',
    'MY BOTTLE, MY RESENTMENTS, AND ME',
    'AND ME',
    'HE LIVED ONLY TO DRINK',
    'SAFE HAVEN',
    'LISTENING TO THE WIND',
    'TWICE GIFTED',
    'BUILDING A NEW LIFE',
    'ON THE MOVE',
    'A VISION OF RECOVERY',
    'GUTTER BRAVADO',
    'EMPTY ON THE INSIDE',
    'GROUNDED',
    'ANOTHER CHANCE',
    'A LATE START',
    'LATE START',
    'FREEDOM FROM BONDAGE',
    'A.A. TAUGHT HIM TO HANDLE',
    'SOBRIETY',
    'TO HANDLE SOBRIETY',

    'Appendices',
    'The A.A. Tradition',
    'The Twelve Traditions',
    ['( THE LONG FORM )', 'Twelve Traditions, Long Form'],
    'Spiritual Experience',
    'The Medical View On A.A.',
    'The Lasker Award',
    'The Religious View on A.A.',
    'How to Get in Touch With A.A.',
    'The Twelve Concepts (Short Form)',
  ].map((x) => (typeof x == 'string' ? [x.toUpperCase(), x.toUpperCase()] : (x as [string, string]))),
);
// Marks lines that continue a word from a previous line
function markBrokenWords(lines: BlockOf<MarkedLine>[]) {
  // We manually manage the "last" element instead of using lines.at(i - 1) so we can skip the
  // title and page numbers while preserving the last body line
  let last: BlockOf<MarkedLine> | undefined = undefined;

  for (let i = 0; i < lines.length; i++) {
    const current = lines[i];

    // Skip title lines, etc.
    if (['title', 'chapter', 'page number'].includes(current.item.kind)) continue;

    // Skip the first body line
    if (!last) {
      last = current;
      continue;
    }

    const firstItemOfCurrent = current.item.contents[0];
    const lastItemOfLast = last.item.contents[last.item.contents.length - 1];

    // Find the candidates for a word broken across lines
    const firstWordInCurrentItem: string | undefined = firstItemOfCurrent.str.match(/^(-?[\w’]+)/u)?.at(1);
    const firstWordInCurrentItemIsWord: boolean =
      firstWordInCurrentItem != undefined && englishWords.check(firstWordInCurrentItem);

    const lastWordInLastItem: string | undefined = lastItemOfLast.str.match(/\b([\w’]+) ?-?$/)?.at(1);
    const lastWordInLastItemIsWord: boolean = lastWordInLastItem != undefined && englishWords.check(lastWordInLastItem);
    const hyphenBetween: boolean = last != undefined && /-$/.test(lastItemOfLast.str);

    // Remove hyphen if it exists, we will replace it later
    if (hyphenBetween)
      last.item.contents[last.item.contents.length - 1].str = last.item.contents[
        last.item.contents.length - 1
      ].str.slice(0, -1);

    const wordsNotInDictionary = ['Plattsburg', 'baffling'];

    const wordSpanningAcrossLines: string | undefined =
      lastWordInLastItem && lastWordInLastItem + firstWordInCurrentItem;
    const wordSpanningAcrossLinesIsWord: boolean =
      wordSpanningAcrossLines != undefined &&
      (wordsNotInDictionary.includes(wordSpanningAcrossLines) ||
        englishWords.check(wordSpanningAcrossLines) ||
        englishWords.check(wordSpanningAcrossLines.toLowerCase()));

    const wordSpanningAcrossLinesWithApostrophe: string | undefined =
      lastWordInLastItem && (lastWordInLastItem + firstWordInCurrentItem).replace('’', "'");
    const wordSpanningAcrossLinesWithoutPossessive: string | undefined =
      wordSpanningAcrossLinesWithApostrophe?.endsWith("'s")
        ? wordSpanningAcrossLinesWithApostrophe.slice(0, -2)
        : undefined;
    const wordSpanningAcrossLinesWithApostropheIsWord: boolean =
      (wordSpanningAcrossLinesWithApostrophe != undefined &&
        englishWords.check(wordSpanningAcrossLinesWithApostrophe.toLowerCase())) ||
      (wordSpanningAcrossLinesWithoutPossessive != undefined &&
        englishWords.check(wordSpanningAcrossLinesWithoutPossessive));

    const bothAreWords = lastWordInLastItemIsWord && firstWordInCurrentItemIsWord;

    const lineBrokeAHyphenatedWord = bothAreWords && hyphenBetween;
    const lineBrokeANonHyphenatedWord = wordSpanningAcrossLinesIsWord || wordSpanningAcrossLinesWithApostropheIsWord;

    if (lineBrokeANonHyphenatedWord) {
      lines[i].item.continuationOfPreviousLine = true;
    } else if (lineBrokeAHyphenatedWord) {
      lines[i].item.continuationOfPreviousLine = 'keep hyphen';
    } else {
      lines[i].item.continuationOfPreviousLine = false;
    }

    last = current;
  }
}

function findFootnoteSymbol(s: string): string | undefined {
  const symbolList = ['*'];
  return symbolList.find((symbol) => s.at(0) == symbol);
}

// Marks lines that contain or reference footnotes in place
function markFootnotes(lines: BlockOf<MarkedLine>[]) {
  // We keep the original indices so we can modify the array in place
  const linesMarkedWithIndices = lines.map((line, lineIndexOverall) => ({ lineIndexOverall, ...line }));

  const pages = Map.groupBy(linesMarkedWithIndices, (line) => line.pageIndex);
  pages.forEach((linesInPage) => {
    const footnotes: { footnote: LineKind.Footnote; lineIndex: number }[] = [];

    for (let i = linesInPage.length - 1; i >= 0; i--) {
      if (linesInPage[i].item.kind == 'page number') continue;

      const firstItemInLine = linesInPage[i].item.contents[0];
      const foundSymbol = findFootnoteSymbol(firstItemInLine.str);
      if (foundSymbol == undefined || footnotes.some(({ footnote }) => foundSymbol == footnote.symbol)) continue;

      const indexOverall = linesInPage[i].lineIndexOverall;

      const footnote: LineKind.Footnote = {
        kind: 'footnote',
        symbol: foundSymbol,
      };

      footnotes.push({ footnote, lineIndex: indexOverall });
      // Mark the line as a footnote
      lines[indexOverall].item = {
        ...lines[indexOverall].item,
        ...footnote,
      };
    }
  });
}

// Marks indented lines in place
function markIndents(lines: BlockOf<MarkedLine>[], italicFontNames: string[]) {
  // We keep the original indices so we can modify the array in place
  const linesMarkedWithIndices = lines.map((line, lineIndexOverall) => ({ lineIndexOverall, ...line }));

  const pages = Map.groupBy(linesMarkedWithIndices, (line) => line.pageIndex);

  pages.forEach((pageLines) => {
    const linesMinusSkipped = pageLines.filter(({ item }) => item.kind == 'normal');
    if (linesMinusSkipped.length == 0) return;

    // Coalesce lines on a page by the nearest quarter of an x value
    const linesGroupedByPosition = Map.groupBy(
      linesMinusSkipped.map(({ position, lineIndexOverall }, indexOnPage) => ({
        x: Math.round(position.x * 4) / 4,
        lineIndexOverall,
        indexOnPage,
      })),
      ({ x }) => x,
    );

    const linesSortedByAscendingXValue = Array.from(linesGroupedByPosition).sort((a, b) => a[0] - b[0]);
    const baselineXValue = linesSortedByAscendingXValue[0][0];

    // skip the first entry with slice(1) because that's (likely) the baseline
    linesSortedByAscendingXValue
      .map(([x, linesOnPage], i) => ({ x, isBaseline: i == 0, linesOnPage }))
      .forEach(({ x, linesOnPage, isBaseline }) =>
        linesOnPage.forEach(({ lineIndexOverall }) => {
          function isCentered(indexOverall: number): boolean {
            // rough heuristic, many false positives
            function italicizedOrPunctuationOrNumbers(line: BlockOf<MarkedLine>): boolean {
              return (
                (line.item.kind === 'normal' || line.item.kind === 'indented') &&
                line.item.contents
                  .map(({ str, fontName }) => {
                    const isPunctuationOrNumbers = /^[0-9., “”’]+$/.test(str);
                    const isItalic = italicFontNames.includes(fontName);

                    return isPunctuationOrNumbers || isItalic;
                  })
                  .every((x) => x)
              );
            }

            const thisLineAndBefore = lines.slice(0, indexOverall + 1);
            const lastTitleIndex = thisLineAndBefore.findLastIndex((i) => i.item.kind === 'title', thisLineAndBefore);
            const betweenTitleAndThisLine = thisLineAndBefore.slice(lastTitleIndex + 1);

            return betweenTitleAndThisLine.every(italicizedOrPunctuationOrNumbers);
          }

          const textIsCentered = isCentered(lineIndexOverall);

          if (textIsCentered || !isBaseline)
            if (lines.at(lineIndexOverall - 1)?.item.kind !== 'big letter')
              lines[lineIndexOverall].item = {
                ...lines[lineIndexOverall].item,
                kind: 'indented',
                centered: textIsCentered,
                indentLevel: Math.round((x - baselineXValue) / 6),
              };
        }),
      );
  });
}

// Marks big letters, titles, chapters, and page numbers, but not paragraphs or footnotes.
// Marks in place.
function markLines(lines: BlockOf<MarkedLine>[]) {
  let context: MarkingContext = {
    mostRecentListNumbers: [],
    mostRecentListId: 0,
  };

  for (let i = 0; i < lines.length; i++) {
    const [marked, newContext] = markLine(lines[i].item, context);

    lines[i].item = marked;
    context = newContext;
  }
}

type MarkingContext = {
  mostRecentListNumbers: number[];
  mostRecentListId: number;
};

// Marks big letters, titles, chapters, and page numbers, but not paragraphs
function markLine(line: MarkedLine, context: MarkingContext): [MarkedLine, MarkingContext] {
  const firstItem = line.contents.at(0);
  const lineInPlainText = line.contents
    .map((item) => item.str)
    .reduce((p, n) => `${p} ${n}`)
    .trim();

  const titleMatches = lineInPlainText.match(/^[0-9]* *(?<title>(?:[(A-Za-z’.,?!)]+ +)*[(A-Za-z’.,?!)]+) *\*?[0-9]*$/);
  const title = titleMatches?.groups?.title;

  const chapterMatches = lineInPlainText.match(/^Chapter +(?<chapter>[0-9]*)$/);
  const chapter = chapterMatches?.groups?.chapter;

  const pageNumberMatches = lineInPlainText.match(/^(?<page>[ivx0-9]*)$/);
  const page = pageNumberMatches?.groups?.page;

  const listMatches = lineInPlainText.match(
    /^(?<listNumberAndPunctuation>\((?<listNumber>[a-c])|(?<listNumber>^[ivxlcIVXLC]+||[0-9][0-9]?|Zero|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve))\b ?(?<post1>[).—]) ?(?<post2>[).—]?) *(?<afterListNumber>.*)$/u,
  );
  const post1 = listMatches?.groups?.post1 ?? '';
  const post2 = listMatches?.groups?.post2 ?? '';
  const wholeListNumber = (listMatches?.groups?.listNumberAndPunctuation ?? '') + post1 + post2;
  const listNumberStr = listMatches?.groups?.listNumber;
  const listNumber = parseListNumberOrLetter(listNumberStr);
  const restOfLine = listMatches?.groups?.afterListNumber;

  const lastListNumber = context.mostRecentListNumbers.at(-1);
  const lastListId = context.mostRecentListId;
  let listId: number | undefined = undefined;

  if (listNumber != undefined && page == undefined) {
    if (lastListNumber == undefined || lastListNumber < listNumber) {
      listId = context.mostRecentListId;
      context.mostRecentListNumbers.push(listNumber);
    } else {
      listId = lastListId + 1;
      context = { mostRecentListNumbers: [listNumber], mostRecentListId: listId };
    }
  }

  let output: MarkedLine;

  if (firstItem != undefined && firstItem.height > 20)
    output = {
      ...line,
      kind: 'big letter',
    };
  else if (title && titles[title.toUpperCase()])
    output = {
      ...line,
      kind: 'title',
      title: titles[title.toUpperCase()],
    };
  else if (chapter)
    output = {
      ...line,
      kind: 'chapter',
      chapter: Number(chapter),
    };
  else if (page)
    output = {
      ...line,
      kind: 'page number',
      page: Number(page),
    };
  else if (
    !line.continuationOfPreviousLine &&
    wholeListNumber !== undefined &&
    listNumber !== undefined &&
    listNumberStr !== undefined &&
    restOfLine !== undefined &&
    listId !== undefined
  )
    output = {
      ...line,
      kind: 'list item',
      number: [wholeListNumber, listNumber],
      listId,
      restOfLine,
    };
  else
    // TODO: Rest
    output = line;

  return [output, context];
}

function normalizeText(toFix: string): string {
  toFix = toFix
    // why did they do this
    .replaceAll(/’’/g, '”')
    // I do not care for the dots personally. style choice
    .replaceAll(/A\. *A\./g, 'AA')
    .replaceAll(/AA ([A-Z])/g, 'AA. $1')
    // spaces are nice
    .replaceAll(/([\w\p{P}])—/gu, '$1 —')
    .replaceAll(/—([\w\p{P}])/gu, '— $1')
    .replaceAll(/ \. \. \./g, '...');

  return toFix;
}

main();
