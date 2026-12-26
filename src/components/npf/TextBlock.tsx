// renders an NPF text block, including inline formatting (bold, links, mentions...).
import type { ReactNode } from "react";
import type { Block } from "@/lib/posts";

type Format = {
  start: number;
  end: number;
  type: "bold" | "italic" | "strikethrough" | "small" | "link" | "mention" | "color";
  url?: string;
  blog?: { name: string; url?: string };
  hex?: string;
};

// NPF formatting offsets count characters. array.from splits by Unicode code
// switch `chars` to text.split("") (UTF-16 units) and compare.
function formatText(text: string, formatting: Format[] = []): ReactNode[] {
  if (!formatting.length) return [text];
  const chars = Array.from(text);

  const cuts = new Set([0, chars.length]);
  for (const f of formatting) { cuts.add(f.start); cuts.add(f.end); }
  const points = [...cuts].filter((n) => n >= 0 && n <= chars.length).sort((a, b) => a - b);

  const out: ReactNode[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [s, e] = [points[i], points[i + 1]];
    let node: ReactNode = chars.slice(s, e).join("");
    for (const f of formatting) {
      if (f.start > s || f.end < e) continue;
      switch (f.type) {
        case "bold": node = <strong>{node}</strong>; break;
        case "italic": node = <em>{node}</em>; break;
        case "strikethrough": node = <s>{node}</s>; break;
        case "small": node = <small>{node}</small>; break;
        case "color": node = <span style={{ color: f.hex }}>{node}</span>; break;
        case "link": node = <a href={f.url} rel="noopener noreferrer">{node}</a>; break;
        case "mention":
          node = <a href={f.blog?.url ?? `https://${f.blog?.name}.tumblr.com`} className="mention">{node}</a>;
          break;
      }
    }
    out.push(<span key={s}>{node}</span>);
  }
  return out;
}

export function TextBlock({ block }: { block: Block }) {
  const body = formatText(block.text ?? "", block.formatting);
  const indent = block.indent_level ? { marginLeft: `${block.indent_level * 1.5}em` } : undefined;

  switch (block.subtype) {
    case "heading1": return <h2 className="npf-h1">{body}</h2>;
    case "heading2": return <h3 className="npf-h2">{body}</h3>;
    case "quote": return <p className="npf-quote">{body}</p>;
    case "indented": return <blockquote style={indent}>{body}</blockquote>;
    case "chat": return <p className="npf-chat">{body}</p>;
    case "quirky": return <p className="npf-quirky">{body}</p>;
    case "ordered-list-item":
    case "unordered-list-item": return <li style={indent}>{body}</li>;
    default: return <p style={indent}>{body}</p>;
  }
}
