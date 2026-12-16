export function Footnote({ symbol, children }: { symbol: string; children: React.ReactNode }) {
  return (
    <p className="mb-2 indent-4 text-lg font-serif">
      {symbol}: {children}
    </p>
  );
}
