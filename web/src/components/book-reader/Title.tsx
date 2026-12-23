import { useChapterProgress } from './ChapterProgressContext';

export function Title({ title }: { title: string }) {
  const { progress } = useChapterProgress();

  return (
    <div className="flex flex-col pt-2 mb-8 mt-4 font-bold text-center text-2xl sticky top-0 z-10 bg-(--color-background) border-b-2 border-taupe-600">
      <h1 className="mb-2">{title}</h1>
      <div className="w-full h-0.5 flex flex-row">
        <div style={{ width: `${progress}%` }} className="h-full bg-muted-foreground"></div>
      </div>
    </div>
  );
}
