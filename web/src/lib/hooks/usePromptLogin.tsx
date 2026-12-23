import { createContext, useContext } from 'react';

export type PromptLoginContext = (x: { message: string; description: string }) => () => void;

export const PromptLoginContext = createContext<PromptLoginContext | null>(null);

export function usePromptLogin() {
  const context = useContext(PromptLoginContext);

  if (!context) {
    throw new Error('useChapterProgress must be used within a ChapterProgressContext');
  }

  return context;
}
