import Link from "next/link";
import type { ReactNode } from "react";
import { menu, routes, site } from "@/content/site";
import { MainButton } from "./main-button";

const wordmark = "font-display text-[17px] font-bold tracking-[0.14em] text-foam uppercase";
const mono = "font-mono text-[12.5px] tracking-[0.03em] text-mist";
const quietLink = "text-soft underline-offset-4 hover:text-foam hover:underline";

/** Header, main and footer shared by every page of the full site. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-4 z-50 -translate-y-[200%] rounded-full bg-foam px-5 py-3 font-semibold text-deep focus:translate-y-0"
      >
        {site.skipLink}
      </a>
      <header className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-7 py-6">
        <div className="flex flex-col gap-1">
          <Link href={routes.home.path} className={wordmark}>
            {site.name}
          </Link>
          <span className={mono}>{site.coordinates}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <nav aria-label={site.menuLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {menu.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className={quietLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <MainButton />
        </div>
      </header>
      <main id="main" className="scroll-mt-4">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-start justify-between gap-8 px-7 py-11">
          <div className="flex flex-col gap-2">
            <span className={wordmark}>{site.name}</span>
            <span className={mono}>{site.address}</span>
            <a href={`mailto:${site.email}`} className="text-foam underline decoration-mist underline-offset-4">
              {site.email}
            </a>
          </div>
          <div className="flex max-w-[36ch] flex-col gap-4">
            <p className="text-foam">{site.ownershipLine}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {Object.values(routes).map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className={quietLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
