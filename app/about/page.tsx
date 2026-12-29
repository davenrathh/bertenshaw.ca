import type { Metadata } from "next";
import { CopyText } from "@/components/copy";
import { about } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <h1 className="text-4xl font-bold text-brand sm:text-5xl">About</h1>
      <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-slate-700">
        {about.map((copy) => (
          <CopyText copy={copy} key={copy.text} />
        ))}
      </div>
    </>
  );
}
