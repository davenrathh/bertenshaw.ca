import type { Metadata } from "next";
import { EntryList } from "@/components/entry-list";
import { services } from "@/content/site";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <h1 className="mb-10 text-4xl font-bold text-brand sm:text-5xl">Services</h1>
      <EntryList entries={services} />
    </>
  );
}
