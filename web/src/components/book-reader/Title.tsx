export function Title({ title }: { title: string }) {
  return (
    <h1 className="py-2 mb-8 mt-4 font-bold font-sans text-center text-2xl sticky top-0 z-10 bg-(--color-background) border-b-2 border-taupe-600">
      {title}
    </h1>
  );
}
