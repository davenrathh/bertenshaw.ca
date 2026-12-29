import type { Metadata } from "next";
import { EntryList } from "@/components/entry-list";
import { pastWork } from "@/content/site";

export const metadata: Metadata = { title: "Past work" };

export default function PastWork() {
  return (
    <>
      <h1 className="mb-10 text-4xl font-bold text-brand sm:text-5xl">Past work</h1>
      <EntryList entries={pastWork} />
    </>
  );
}
