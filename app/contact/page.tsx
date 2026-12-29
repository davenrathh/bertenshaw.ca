import type { Metadata } from "next";
import { CopyText, PlaceholderTag } from "@/components/copy";
import { contact } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <h1 className="text-4xl font-bold text-brand sm:text-5xl">Contact</h1>
      <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-slate-700">
        <CopyText copy={contact.intro} />
        {contact.email ? (
          <a
            className="inline-block rounded-md bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
        ) : (
          <p>
            <PlaceholderTag />
            Your public email address.
          </p>
        )}
      </div>
    </>
  );
}
