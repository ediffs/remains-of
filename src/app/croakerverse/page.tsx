import Link from "next/link";
import Image from "next/image";
import { arcs } from "@/lib/arcs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Croakerverse Archives",
    description: "Archive of all Muppet Joker arcs."
};

const FURTHER_BLOGS = [
  { name: "Sybil", href: "https://www.tumblr.com/n0ctur4v4mp1r4" },
  { name: "Statler", href: "https://www.tumblr.com/statleragainstposers" },
  { name: "Birdie", href: "https://www.tumblr.com/my-blue-birdie" },
  { name: "Scarlet", href: "https://www.tumblr.com/scarlet-worms" },
  { name: "Mal", href: "https://www.tumblr.com/paperthin-carapace" },
];

const RESOURCES = [
  [
    { name: "Archival Email", href: "mailto:croaker@emarsh.ca" },
    { name: "Dashcon 2 Vods", href: "https://www.zeffy.com/en-CA/ticketing/the-dashcon-2-vods" },
  ],
  [
    { name: "Croakerverse Wiki", href: "https://croakerverse.miraheze.org/wiki" },
    { name: "KYM Summary", href: "https://knowyourmeme.com/sensitive/memes/the-muppet-joker" },
  ],
];

export default function Croakerverse() {
  return (
    <main className="flex items-center justify-center px-2 py-10 sm:px-4 sm:py-16">
      <div className="card w-full max-w-3xl px-4 py-12 sm:px-12 sm:py-16">
        <div className="flex flex-col items-center gap-6 sm:items-start">
          <h1 className="heading break-words text-2xl min-[400px]:text-3xl sm:text-5xl border-b-8 border-acid pb-2">
            Croakerverse Archives
          </h1>
          <p className="body-text">
            The Croakerverse consists of a chain of Tumblr blogs, revolving around user
            <Link href="https://www.tumblr.com/the-muppet-joker/" target="_blank" className="site-link">
            &nbsp;the-muppet-joker
            </Link>
            . The tale that has sprung from these blogs is a fascinating case study for an increasingly prevalent medium of storytelling—online performance art.
          </p>
          <p className="body-text">
            The Croakerverse is difficult to read linearly, given the multi-blog nature of the story, as well as Tumblr&apos;s horrible search function. While some
            <Link href="https://youtu.be/lYtY8q8gj40?si=zs1ykQV_Hg2lzsW9" target="_blank" className="site-link">
            &nbsp;videos
            </Link>
            &nbsp;have tried to streamline certain arcs, the full madness of the Muppet Joker has never been contained in one place.
          </p>
          <p className="body-text">
            My goal for this project is to build an archival which provides the full narrative experience of The Croakerverse, while removing the fluff, and providing readers the story in its most digestible fashion.
          </p>
          <p className="box body-text border-acid">
            Content Warnings: NSFW Language, Gore, Blood, Sexual Content, Misogyny. These pages were curated for internet archival and storytelling purposes, and were created to demonstrate my interest in Internet Archaeology. I do not necessarily endorse any of the views expressed in this story, it is purely fictional.
          </p>

          <h2 className="heading-sub text-3xl">Index</h2>
          {arcs.map((arc) => (
            <div key={arc.slug} className="panel w-full p-4 sm:p-6">
              <h3 className="break-words text-xl font-black uppercase">
                <Link href={`/croakerverse/${arc.slug}`} className="site-link">
                  {arc.title}
                </Link>
              </h3>
              <p className="body-text mt-1 text-sm leading-6">{arc.description}</p>
              {arc.resource != null ? (
                <Link href={arc.resource.link} target="_blank" className="site-link">
                  {arc.resource.name}
                </Link>
              ) : null}
            </div>
          ))}

          <h2 className="heading-sub text-3xl">The Process</h2>
          <p className="body-text">
            As someone who was introduced to The Croakerverse relatively recently, one of the trickiest parts of this whole process was figuring out which blogs to include.
            One of the great joys of this medium is the little stories that spring off the main blog. People create OCs and integrate them into the story, and I included that where I could!
          </p>
          <p className="body-text">
            This is not the &quot;complete&quot; version of The Croakerverse&apos;s narrative. These blogs are too massive to chronical in a coherent fashion.
            I kept the blogs that were most interesting to me, and that might be completely different to the blogs others enjoyed. If there&apos;s a character or series of posts you want me to include, send me an email and I&apos;d be happy to hear you out.
          </p>
          <p className="body-text">
            I don&apos;t have the time to archive every single Croakerverse-adjacent blog, and you might not either, so it&apos;s important that we cherish this story and community while it lasts.
            A few Croakerverse blogs I enjoyed but didn&apos;t know how to include in my archival were
            {FURTHER_BLOGS.map((b) => (
              <span key={b.name}>
                {" "}
                <Link href={b.href} target="_blank" className="site-link">{b.name}</Link>,
              </span>
            ))}
            {" "}and of course,{" "}
            <Link href="https://youtu.be/4_pBJ6i71Bk" target="_blank" className="site-link">Bethany Rage</Link>
            {" "}(RIP).
          </p>
          <h2 className="heading-sub text-3xl">Dive Deeper</h2>
          <p className="body-text">
            Here are some more resources if you are interested in diving deeper into The Croakerverse.
          </p>
          <div className="flex w-full flex-col items-center gap-4 sm:flex-row">
            {RESOURCES.map((group, i) => (
              <div key={i} className="panel flex w-full flex-wrap items-center gap-3 p-4 sm:w-auto sm:p-6">
                {group.map((r) => (
                  <Link key={r.name} href={r.href} target="_blank" className="site-link site-button px-3 text-sm sm:px-4 sm:text-lg">
                    {r.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <Link
            href="https://media.remainsof.ca/croakerverse.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[500px] transition hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-acid active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <Image src="/download.png" alt="Download button." width={500} height={500} className="block h-auto w-full" />
          </Link>
        </div>
      </div>
    </main>
  );
}
