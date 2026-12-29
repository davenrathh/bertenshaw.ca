import { CopyText } from "@/components/copy";
import type { Entry } from "@/content/site";

export function EntryList({
  entries,
  headingLevel: Heading = "h2",
}: {
  entries: Entry[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="divide-y divide-slate-300 border-y border-slate-300">
      {entries.map((entry) => (
        <li className="grid gap-2 py-6 sm:grid-cols-[1fr_2fr] sm:gap-8" key={entry.title}>
          <Heading className="text-xl font-semibold">{entry.title}</Heading>
          <CopyText className="leading-7 text-slate-700" copy={entry.summary} />
        </li>
      ))}
    </ul>
  );
}
