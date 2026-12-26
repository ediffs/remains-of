import type { Metadata } from "next";
import { BlogPost, type BlogEntry } from "@/components/blog/BlogPost";
import { readFileSync } from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Blog",
  description: "Personal blog posts.",
};

// Placeholder posts. Replace with your real ones (or load them from files later).
const entries: BlogEntry[] = JSON.parse(readFileSync(path.join(process.cwd(), "data", "blog.json"), "utf8"));;

export default function Blog() {
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date)); // newest first

  return (
    <main className="flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="card w-full max-w-3xl px-6 py-16 sm:px-12">
        <div className="flex flex-col gap-6">
          <h1 className="heading text-4xl sm:text-5xl border-b-8 border-acid pb-2 self-start">
            Blog
          </h1>
          {(sorted.map((e) => <BlogPost key={e.slug} entry={e} />))}
        </div>
      </div>
    </main>
  );
}
