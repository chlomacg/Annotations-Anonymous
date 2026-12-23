import { useChapterProgress } from './ChapterProgressContext';
import { authClient } from '@/lib/backend';
import { usePromptLogin } from '@/lib/hooks/usePromptLogin';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookBookmark } from '@fortawesome/free-solid-svg-icons';
import { useOnReachTop } from '@/lib/hooks/useOnReachTop';

export function Paragraph({
  bigLetter,
  space,
  className,
  index,
  children,
}: {
  bigLetter: string;
  space: string;
  className?: string;
  index: number;
  children: React.ReactNode;
}) {
  const { storeLastReadItem } = useChapterProgress();
  const ref = useOnReachTop(() => storeLastReadItem(index));

  const promptLogin = usePromptLogin();
  const prompt = {
    message: 'Log in to save your progress',
    description: "We'll mark this section read when you return",
  };
  const loggedIn = authClient.useSession().data !== undefined;

  return (
    <p className={className ?? ''} ref={ref}>
      {bigLetter}
      {space}
      {children}
      {!loggedIn && (
        <button onClick={promptLogin(prompt)} className="ml-2 cursor-pointer text-taupe-200">
          <FontAwesomeIcon icon={faBookBookmark} />
        </button>
      )}
    </p>
  );
}
