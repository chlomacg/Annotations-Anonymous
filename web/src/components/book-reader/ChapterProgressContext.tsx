import { createContext, useContext } from 'react';

export type ChapterProgressContext = {
  progress: number; // 0-100, used for progress bar. 0 if top of chapter is not above viewport, 100 if bottom of chapter is in viewport.
  storeLastReadItem: (itemIndex: number) => void; // The index of the paragraph/item that was at the top of the page
};

export const ChapterProgressContext = createContext<ChapterProgressContext | null>(null);

export function useChapterProgress() {
  const context = useContext(ChapterProgressContext);

  if (!context) {
    throw new Error('useChapterProgress must be used within a ChapterProgressContext');
  }

  return context;
}
