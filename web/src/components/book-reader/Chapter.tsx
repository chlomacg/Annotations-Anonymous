import { queryClient, trpc } from '@/lib/backend';
import { cumulativeWordCountsByChapter, type ChapterId } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { ChapterProgressContext } from './ChapterProgressContext';
import { useReadProgress } from '@/lib/hooks/useReadProgress';
import { initialTrackerState, trackPosition, TUNING } from '@/lib/readingTracker';

function countWords(chapterId: ChapterId, from: number, to: number) {
  const beforeFrom = Math.max(0, from - 1);
  const beforeFromCumulative = cumulativeWordCountsByChapter[chapterId][beforeFrom];
  const toCumulative = cumulativeWordCountsByChapter[chapterId][to];
  return toCumulative - beforeFromCumulative;
}

export function Chapter({ id: chapterId, children }: { id: ChapterId; children: React.ReactNode }) {
  const { ref, progress } = useReadProgress();

  const { mutate } = useMutation({
    ...trpc.book.setReadingProgress.mutationOptions(),
    // Run saves one at a time so an older one can't land after a newer one
    scope: { id: 'reading-progress' },
    onSuccess: (_, variables) => {
      queryClient.setQueryData(trpc.book.getMostRecentlyReadChapter.queryKey(), () => ({
        chapter_id: variables.chapterId,
        paragraph_index_last_read: variables.paragraphIndexLastRead,
        last_read_on: new Date(),
      }));
    },
  });

  const tracker = useRef(initialTrackerState);
  const pending = useRef<{ index: number; since: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const cancelPending = useCallback(() => {
    clearTimeout(timer.current);
    pending.current = null;
  }, []);

  const storeLastReadItem = useCallback(
    (paragraphIndexLastRead: number) => {
      if (document.visibilityState !== 'visible') return;

      const now = Date.now();
      const since = pending.current?.since ?? now;
      pending.current = { index: paragraphIndexLastRead, since };

      clearTimeout(timer.current);
      timer.current = setTimeout(
        () => {
          pending.current = null;
          const result = trackPosition(tracker.current, paragraphIndexLastRead, Date.now(), (from, to) =>
            countWords(chapterId, from, to),
          );
          tracker.current = result.state;
          if (result.save) mutate({ chapterId, paragraphIndexLastRead });
        },
        Math.max(0, Math.min(TUNING.settleMs, since + TUNING.maxWaitMs - now)),
      );
    },
    [chapterId, mutate],
  );

  useEffect(() => {
    // Time spent in a background tab or with the screen off is not reading time
    const onVisibilityChange = () => {
      cancelPending();
      const { position } = tracker.current;
      if (document.visibilityState === 'visible' && position) {
        tracker.current = { ...tracker.current, position: { ...position, at: Date.now() } };
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelPending();
    };
  }, [cancelPending]);

  const chapterProgress = useMemo(() => ({ progress, storeLastReadItem }), [progress, storeLastReadItem]);

  return (
    <div id={chapterId} ref={ref}>
      <ChapterProgressContext value={chapterProgress}>{children}</ChapterProgressContext>
    </div>
  );
}
