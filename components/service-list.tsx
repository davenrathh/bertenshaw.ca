import { services } from "@/content/site";
import { PixelEdge } from "./pixel-edge";

const colors = [
  { edge: "text-mint", block: "bg-mint" },
  { edge: "text-sun", block: "bg-sun" },
  { edge: "text-coral", block: "bg-coral" },
];

export function ServiceList({ headingLevel: Heading = "h2" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid max-lg:col-span-full lg:grid-cols-3">
      {services.map((service, i) => {
        const color = colors[i % colors.length];
        return (
          <li className="flex min-w-0 flex-col" key={service.name}>
            <PixelEdge className={color.edge} seed={i + 1} />
            <div className={`flex-1 px-6 pt-8 pb-14 text-brand-dark lg:px-8 lg:pb-16 ${color.block}`}>
              <Heading className="max-w-sm text-3xl leading-tight font-extrabold tracking-tight text-balance xl:text-4xl">
                {service.problem}
              </Heading>
              <p className="mt-6 text-lg font-bold">{service.name}</p>
              <p className="mt-1 max-w-md text-lg leading-7">{service.summary}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
