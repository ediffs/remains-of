"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExcludeButton({ id }: { id: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function onClick() {
    setState("busy");
    try {
      const res = await fetch(`http://127.0.0.1:3001/exclude/${id}`, { method: "POST" });
      if (!res.ok) throw new Error();
      setState("done");
      router.refresh();         // reload the page's posts without the excluded one
    } catch {
      setState("error");         // usually: the exclude server isn't running
    }
  }

  return (
    <button
      className="site-link site-button cursor-pointer px-2 py-0.5 text-sm disabled:cursor-default disabled:opacity-50"
      disabled={state === "busy" || state === "done"}
      onClick={onClick}
    >
      {state === "done" ? "Excluded" : state === "error" ? "Run Exclude-Server" : "Exclude"}
    </button>
  );
}
