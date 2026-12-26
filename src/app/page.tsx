import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Remains Of",
    description: "Internet archival."
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 sm:py-16">
      <main className="card w-full max-w-3xl flex flex-col py-16 px-6 sm:px-12">
        <div className="flex flex-col items-center gap-6 sm:items-start sm:text-left">
          <h1 className="heading text-5xl border-b-8 border-acid pb-2">
            Home
          </h1>
          <p className="body-text max-w-xl">
            My name is Finch (like the bird), you may refer to me using she/her but I&apos;m mostly just text on a website so call me what you&apos;d like.
          </p>
          <h2 className="heading-sub text-2xl">
            Purpose
          </h2>
          <p className="body-text max-w-xl">
            I was raised on the web, and I&apos;m upset by the current state of social media.
            Fundamentally, I believe that the internet is a place for stories to be told, experiences to be shared.
          </p>
          <p className="body-text max-w-xl">
            An immense amount of creativity is put into telling the most intricate, ridiculous stories using social media.
            Creativity which is completely WASTED by companies such as Tumblr and Meta,
            who are racing to the bottom in an attempt to scrub anything creative and meaningful from their respective platforms.
          </p>
          <p className="body-text max-w-xl">
            Not to mention the impact of the mass adoption of LLMs on the freedom of artists,
            and how non-slop websites are getting increasingly rare leading to the internet feeling like a hollow shell of its former—
          </p>
          <Image src="/economy.png" width={600} height={200} alt="Economy line going up." loading="lazy"/>
          <p className="body-text max-w-xl">
            Oh my god look! The economy is going up! Never mind!
          </p>
        </div>
      </main>
    </div>
  );
}
