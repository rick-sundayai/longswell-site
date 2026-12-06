import { HoldingPage } from "@/components/holding-page";
import { site } from "@/content/site";
import { isHolding } from "@/lib/site-mode";

export default function Home() {
  if (isHolding()) return <HoldingPage />;

  // Live mode. The homepage replaces this in ticket #5.
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1120px] items-center px-7">
      <h1 className="font-display text-[17px] font-bold tracking-[0.14em] text-foam uppercase">{site.name}</h1>
    </main>
  );
}
