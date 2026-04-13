import type { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <div
      className={`relative bg-white p-10 rounded-4xl h-80 shadow-sm shadow-gray-300`}
    >
      {children}
    </div>
  );
}
