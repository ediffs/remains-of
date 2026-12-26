import Link from "next/link";
import type { Post as PostData } from "@/lib/posts";
import { Blocks } from "./Blocks";
import ExcludeButton from "../ExcludeButton";
import { tagSlug } from "@/lib/tag-slug";

const dateFmt = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Louisville" // random city in kentucky
});

export function Post({ post }: { post: PostData }) {
  return (
    <div className="w-full max-w-4xl px-4 py-6 sm:px-12">
      <div className="panel w-full">
        <article className="post pb-3" id={`post-${post.id}`}>
          <header>
            <strong className="font-black uppercase tracking-wide">{post.blog}</strong>
            <Link href={post.url} target="_blank" className="quiet-link">
              <time dateTime={new Date(post.timestamp * 1000).toISOString()}> {dateFmt.format(post.timestamp * 1000)}</time>
            </Link>
          </header>

          {post.trail.map((t, i) => (
            <section key={i} className="trail-item">
              <p className="trail-blog font-bold">🔄 {t.blog?.name ?? t.broken_blog_name ?? "deleted blog"}</p>
              <Blocks content={t.content} layout={t.layout} />
            </section>
          ))}

          {post.content.length > 0 && (
            <section className="own-content">
              {post.trail.length > 0 && <p className="trail-blog font-bold">{post.blog}</p>}
              <Blocks content={post.content} layout={post.layout} />
            </section>
          )}

          {post.tags.length > 0 && (
            <footer className="tags text-gray-400">
              {post.tags.map((t) => {
                const slug = tagSlug(t);
                return slug
                  ? <Link key={t} href={`/croakerverse/${slug}`} className="quiet-link"> #{t}</Link>
                  : <span key={t}> #{t}</span>
              })}
            </footer>
          )}
        </article>
        {process.env.NODE_ENV === "development" && <ExcludeButton id={post.id} />}
      </div>
    </div>
  );
}
