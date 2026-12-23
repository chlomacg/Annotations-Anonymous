import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { authClient } from '@/lib/backend';
import { MinimalDialog } from './my-ui/Dialog';

export function LoginDialog({
  loginPrompted,
  setLoginPrompted,
  prompt,
}: {
  loginPrompted: boolean;
  setLoginPrompted: (_: boolean) => void;
  prompt: { message: string; description: string };
}) {
  const signIn = async () => {
    await authClient.signIn.social({
      provider: 'google',
      callbackURL: 'https://annotationsanonymous.com/social',
    });
  };
  return (
    <MinimalDialog open={loginPrompted} onClose={() => setLoginPrompted(false)} title={prompt.message}>
      <h1>{prompt.description}</h1>
      <button
        onClick={signIn}
        className="p-2 bg-primary text-primary-foreground font-semibold font-sans mt-3 w-full rounded-lg"
      >
        Sign in with Google
      </button>
    </MinimalDialog>
  );

  // return (
  //   <Dialog open={loginPrompted} onOpenChange={setLoginPrompted}>
  //     <DialogContent className="sm:max-w-106.25">
  //       <DialogHeader>
  //         <DialogTitle>{prompt.message}</DialogTitle>
  //         <DialogDescription>{prompt.description}</DialogDescription>
  //       </DialogHeader>
  //       <Button onClick={signIn}>Sign in with Google</Button>
  //     </DialogContent>
  //   </Dialog>
  // );
}
