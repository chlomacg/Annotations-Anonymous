export function List({
  style,
  children,
}: {
  style: 'decimal' | 'alpha-parentheses' | '[upper-roman]' | '[lower-roman]';
  children: React.ReactNode;
}) {
  const styles: Record<string, string> = {
    decimal: 'list-decimal',
    'alpha-parentheses': 'list-alpha-parentheses',
    '[upper-roman]': 'list-[upper-roman]',
    '[lower-roman]': 'list-[lower-roman]',
  };
  return <ol className={`${styles[style]} text-lg py-4 lg:pl-12 pl-8 font-serif text-justify`}>{children}</ol>;
}
