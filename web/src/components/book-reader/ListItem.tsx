import type React from 'react';

export function ListItem({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <li key={index} className="pl-4 pb-4">
      {children}
    </li>
  );
}
