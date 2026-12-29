import Link from "next/link";
import { nav, site } from "@/content/site";

export function Header() {
  return (
    <header className="site-header border-b border-slate-300 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-5">
        <Link className="text-lg font-bold" data-retro="text" href="/">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-block py-1 underline-offset-4 hover:underline"
                  data-retro="text"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
