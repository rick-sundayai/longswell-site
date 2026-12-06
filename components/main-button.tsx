import Link from "next/link";
import { routes, site } from "@/content/site";

// The one main button. Same words on every page, always to the Book a call page,
// never straight to the calendar. It takes no wording of its own. Coral is allowed here.
export function MainButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href={routes.book.path}
      data-main-button
      className={`inline-flex items-center rounded-full bg-coral px-6 py-[15px] font-semibold whitespace-nowrap text-coral-ink transition-[filter] duration-150 hover:brightness-110 ${className}`}
    >
      {site.button}
    </Link>
  );
}
