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
    <p className={`${className ?? ''} text-justify text-lg font-serif`}>
      {bigLetter}
      {space}
      {children}
    </p>
  );
}
