export function Paragraph({
  bigLetter,
  space,
  className,
  children,
}: {
  bigLetter: string;
  space: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p className={className ?? ''}>
      {bigLetter}
      {space}
      {children}
    </p>
  );
}
