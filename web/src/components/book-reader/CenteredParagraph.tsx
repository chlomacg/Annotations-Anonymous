export function CenteredParagraph({ children }: { children: React.ReactNode }) {
  return <p className="mx-auto max-w-md md:indent-6 indent-3 font-serif">{children}</p>;
}
