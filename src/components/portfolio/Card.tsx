import type { ReactNode } from "react";

export function Card({ children, labelledBy }: { children: ReactNode; labelledBy?: string }) {
  return (
    <article className="card" {...(labelledBy ? { "aria-labelledby": labelledBy } : {})}>
      {children}
    </article>
  );
}
