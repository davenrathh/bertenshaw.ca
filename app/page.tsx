import Link from "next/link";
import { EntryList } from "@/components/entry-list";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { RetroIntro } from "@/components/retro-intro";
import { ServiceList } from "@/components/service-list";
import { closing, pastWork } from "@/content/site";

const sectionTitle =
  "text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-brand sm:text-5xl";

export default function Home() {
  return (
    <>
      <RetroIntro>
        <Hero />
      </RetroIntro>
      <Experience />
      <h2 className={`mt-20 mb-6 lg:mt-28 ${sectionTitle}`}>Problems I can help you fix</h2>
      <ServiceList headingLevel="h3" />
      {pastWork.length > 0 && (
        <section className="mt-20 lg:mt-28">
          <h2 className={`mb-8 ${sectionTitle}`}>Past work</h2>
          <EntryList entries={pastWork} headingLevel="h3" />
        </section>
      )}
      <section className="py-20 lg:py-28">
        <h2 className={`max-w-3xl ${sectionTitle}`}>{closing.title}</h2>
        <p className="mt-5 text-xl leading-8 text-slate-700">{closing.intro}</p>
        <Link
          className="mt-8 inline-block rounded-md bg-brand px-6 py-3.5 text-lg font-semibold text-white hover:bg-brand-dark"
          href="/about#contact"
        >
          Get in touch
        </Link>
      </section>
    </>
  );
}
