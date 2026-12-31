import Link from "next/link";
import { hero } from "@/content/site";
import { BeforeAfter } from "./before-after";

export function Hero() {
  return (
    <section className="grid flex-1 content-center items-center gap-12 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div>
        <h1
          className="text-5xl leading-[1.02] font-extrabold tracking-tight text-balance text-brand sm:text-6xl xl:text-7xl"
          data-retro="title"
        >
          {hero.title}
        </h1>
        <p className="mt-6 max-w-lg text-xl leading-8 text-slate-700" data-retro="text">
          {hero.intro}
        </p>
        <Link
          className="mt-8 inline-block rounded-md bg-brand px-6 py-3.5 text-lg font-semibold text-white hover:bg-brand-dark"
          data-retro="button"
          href="/about#contact"
        >
          Get in touch
        </Link>
      </div>
      <BeforeAfter />
    </section>
  );
}
