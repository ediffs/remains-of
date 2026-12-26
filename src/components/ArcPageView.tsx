import Link from "next/link";
import { notFound } from "next/navigation";
import { getArcPage } from "@/lib/posts";
import { Post } from "@/components/npf/Post";
import PageProgress from "./PageProgress";

export function ArcPageView({ arc, n }: { arc: string; n: number }) {
  const data = getArcPage(arc, n);
  if (!data) notFound();

  const pageHref = (p: number) => (p === 1 ? `/croakerverse/${arc}` : `/croakerverse/${arc}/page/${p}`);

  const pager = (home: boolean) => (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {home && (
        <Link
          href={`/croakerverse/`}
          className="site-link site-button text-sm md:text-lg px-3 md:px-4 transition-transform"
        >
          Home
        </Link>
      )}
      {data.page > 1 && (
        <Link href={pageHref(data.page - 1)} className="site-link site-button">← Prev</Link>
      )}
      {data.page < data.pageCount ? (
        <Link href={pageHref(data.page + 1)} className="site-link site-button">Next →</Link>
      ) : data.nextArc ? (
        <Link href={`/croakerverse/${data.nextArc.slug}`} className="site-link site-button">Next Arc →</Link>
      ) : null}
    </div>
  );

  return (
    <main className="page-bg flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl px-6 py-8 space-y-6 text-center">
        <h1 className="heading pt-12 text-3xl text-balance">{data.arc.title}</h1>
        <PageProgress currPage={data.page} finalPage={data.pageCount}></PageProgress>
        {pager(true)}
      </div>
      {data.posts.map((p) => <Post key={p.id} post={p} />)}
      <div className="w-full max-w-3xl px-6 py-8 space-y-6 text-center">
        <PageProgress currPage={data.page} finalPage={data.pageCount}></PageProgress>
        {pager(false)}
      </div>
    </main>
  );
}
