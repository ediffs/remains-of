import Link from "next/link";

export type BlogEntry = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags?: string[];
};

const dateFmt = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" });

// one blog post preview
export function BlogPost({ entry }: { entry: BlogEntry }) {
  return (
    <article className="panel w-full bg-black">
      <time dateTime={entry.date} className="text-sm font-black uppercase tracking-wide text-gray-400">
        {dateFmt.format(new Date(entry.date))}
      </time>
      <h2 className="mt-2 text-2xl font-black">
        <Link href={`/blog/${entry.slug}`} className="site-link">
          {entry.title}
        </Link>
      </h2>
      <p className="body-text mt-2">{entry.summary}</p>
      {entry.tags && entry.tags.length > 0 && (
        <p className="mt-3 text-sm text-gray-400">
          {entry.tags.map((t) => (
            <span key={t}> #{t}</span>
          ))}
        </p>
      )}
    </article>
  );
}
