import { EntryList } from "@/components/entry-list";
import { Hero } from "@/components/hero";
import { RetroIntro } from "@/components/retro-intro";
import { pastWork } from "@/content/site";

export default function Home() {
  return (
    <>
      <RetroIntro>
        <Hero />
      </RetroIntro>
      <section className="mt-20">
        <h2 className="mb-6 text-3xl font-bold">Past work</h2>
        <EntryList entries={pastWork} headingLevel="h3" />
      </section>
    </>
  );
}
