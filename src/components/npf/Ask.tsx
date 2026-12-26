import type { ReactNode } from "react";
// just the question
export function Ask({ asker, children }: { asker?: string; children: ReactNode }) {
  const name = asker ?? "anonymous";
  return (
    <div className="box my-4 border-l-8 border-l-acid">
      <p className="mb-2 text-sm font-black uppercase tracking-wide">
        💌{" "}
        {asker ? (
          <a href={`https://${asker}.tumblr.com`} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        ) : (
          <span className="italic">{name}</span>
        )}{" "}
        asked:
      </p>
      <div className="italic">{children}</div>
    </div>
  );
}
