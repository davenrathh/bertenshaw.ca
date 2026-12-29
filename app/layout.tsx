import type { Metadata } from "next";
import { Header } from "@/components/header";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" suppressHydrationWarning>
      <head>
        {/* Runs before the first paint, so returning visitors don't see the intro flash up. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("intro-seen")==="1")document.documentElement.dataset.intro="off"}catch{}',
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-14">{children}</main>
        <footer className="border-t border-slate-300">
          <p className="mx-auto max-w-7xl px-6 py-6 text-slate-600">
            {site.name}, {site.tagline}
          </p>
        </footer>
      </body>
    </html>
  );
}
