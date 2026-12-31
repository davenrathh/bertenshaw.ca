import type { Metadata } from "next";
import { ContactTerminal } from "@/components/contact-terminal";
import { CopyText } from "@/components/copy";
import { PixelEdge } from "@/components/pixel-edge";
import { Portrait } from "@/components/portrait";
import { about, contact, person } from "@/content/site";

export const metadata: Metadata = { title: "About and contact" };

export default function About() {
  return (
    <>
      <section className="scanlines relative col-span-full -mt-14 bg-screen text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-12 px-6 pt-14 pb-32 md:grid-cols-[1fr_1.3fr] lg:gap-20 lg:pt-20 lg:pb-40">
          <Portrait alt={person.name} src={person.photo} />
          <div>
            <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight text-balance text-phosphor sm:text-6xl xl:text-7xl">
              {person.name}
            </h1>
            <div className="mt-6 max-w-xl space-y-5 text-lg leading-8 text-white/85">
              {about.map((copy) => (
                <CopyText copy={copy} key={copy.text} />
              ))}
            </div>
            <a
              className="mt-6 inline-block py-1 text-lg font-semibold text-phosphor underline underline-offset-4 hover:text-white focus-visible:outline-white"
              href={person.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              {person.name} on LinkedIn
            </a>
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px flex overflow-hidden text-white">
          <PixelEdge className="shrink-0" seed={3} />
          <PixelEdge className="shrink-0" seed={8} />
        </div>
      </section>
      <section
        className="grid scroll-mt-28 items-start gap-10 pt-16 pb-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:pt-20"
        id="contact"
      >
        <div>
          <h2 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-brand sm:text-5xl">
            Get in touch
          </h2>
          <div className="mt-5 max-w-md space-y-5 text-xl leading-8 text-slate-700">
            {contact.intro.map((copy) => (
              <CopyText copy={copy} key={copy.text} />
            ))}
          </div>
          <a
            className="mt-8 inline-block rounded-md bg-brand px-6 py-3.5 text-lg font-semibold text-white hover:bg-brand-dark"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
        </div>
        <ContactTerminal email={contact.email} problems={contact.problems} />
      </section>
    </>
  );
}
