// every post with one tag, oldest first, across all arcs.
import Link from "next/link";
import { getPostsByTag } from "@/lib/posts";
import { Post } from "@/components/npf/Post";

export function TagView({ tag }: { tag: string }) {
  const posts = getPostsByTag(tag);

  return (
    <main className="page-bg flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl space-y-6 px-6 py-12 text-center">
        <h1 className="heading text-3xl text-balance wrap-break-word">#{tag.toLowerCase()}</h1>
        <p className="text-sm font-black uppercase tracking-wide">
          {posts.length} post{posts.length === 1 ? "" : "s"}
        </p>
        <Link
          href={`/croakerverse/`}
          className="site-link site-button inline-block text-sm md:text-lg px-3 md:px-4 transition-transform"
        >
          Home
        </Link>
      </div>

      {posts.map((p) => <Post key={p.id} post={p} />)}
    </main>
  );
}
