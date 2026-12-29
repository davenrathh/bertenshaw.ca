import Link from "next/link";
import { hero, services } from "@/content/site";
import { CopyText } from "./copy";

const cardColors = ["bg-mint", "bg-sun lg:translate-x-8", "bg-coral lg:translate-x-16"];

export function Hero() {
  return (
    <section className="grid flex-1 content-center items-center gap-12 py-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pr-16">
      <div>
        <h1
          className="text-5xl leading-[1.02] font-extrabold tracking-tight text-balance text-brand sm:text-6xl xl:text-7xl"
          data-retro="title"
        >
          {hero.title}
        </h1>
        <div data-retro="text">
          <CopyText className="mt-6 max-w-lg text-xl leading-8 text-slate-700" copy={hero.intro} />
        </div>
        <Link
          className="mt-8 inline-block rounded-md bg-brand px-6 py-3.5 text-lg font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-brand-dark"
          data-retro="button"
          href="/contact"
        >
          Get in touch
        </Link>
      </div>
      <ul className="grid gap-4">
        {services.map((service, i) => (
          <li className={cardColors[i % cardColors.length]} data-retro="box" key={service.title}>
            <Link
              className="block p-6 text-brand-dark transition-transform hover:translate-x-2"
              href="/services"
            >
              <h2 className="text-2xl font-bold" data-retro="text">
                {service.title}
              </h2>
              <div data-retro="text">
                <CopyText className="mt-2 leading-6" copy={service.summary} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
