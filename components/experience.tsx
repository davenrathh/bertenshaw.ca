import { experience } from "@/content/site";

export function Experience() {
  return (
    <section className="scanlines col-span-full bg-screen text-white">
      <div className="mx-auto grid max-w-[80rem] gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-phosphor sm:text-5xl">
            {experience.title}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/80">{experience.intro}</p>
        </div>
        <dl className="grid content-start gap-x-12 gap-y-10 sm:grid-cols-2">
          {experience.roles.map((role) => (
            <div className="border-t-2 border-phosphor/40 pt-4" key={role.name}>
              <dt className="font-mono text-lg leading-6 text-phosphor">{role.name}</dt>
              <dd className="mt-2 text-lg leading-7 text-white/85">{role.benefit}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
