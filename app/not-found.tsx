import Link from "next/link";
import { HoldingPage } from "@/components/holding-page";
import { notFound } from "@/content/site";
import { isHolding } from "@/lib/site-mode";

// Any address the build does not know. In holding mode that is the holding page too.
export default function NotFound() {
  if (isHolding()) return <HoldingPage />;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[1120px] flex-col justify-center gap-4 px-7">
      <h1 className="font-display text-4xl font-semibold text-foam">{notFound.title}</h1>
      <p>{notFound.body}</p>
      <p>
        <Link href="/" className="text-foam underline underline-offset-4">
          {notFound.home}
        </Link>
      </p>
    </main>
  );
}
