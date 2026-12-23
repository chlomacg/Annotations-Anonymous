import { useIsAtTop } from '@/lib/hooks/useOnReachTop';
import type { ChapterId } from '@/lib/utils';
import { BookMarked } from 'lucide-react';
import { useChapterProgress } from './ChapterProgressContext';

export function ReadingTracker({ index, children }: { index: number; children: React.ReactNode }) {
  return undefined;
  // <div ref={ref}>
  //   {children}
  //   <button onClick={() => storeLastReadItem(index)}>
  //     <BookMarked />
  //   </button>
  // </div>
}
