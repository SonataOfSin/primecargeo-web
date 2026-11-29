import Link from "next/link";
import { getDictionary } from "@/lib/i18n";

export default function NotFound() {
  const dict = getDictionary("en");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0D0C0A] px-5 text-center text-[#F6F2EB]">
      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#BF9850]">
        {dict.notFound.code}
      </p>
      <h1 className="mt-4 font-display text-5xl font-normal sm:text-6xl">
        {dict.notFound.title}
      </h1>
      <Link
        href="/en"
        className="btn-gold mt-8 inline-flex h-12 items-center px-8 text-[11px] font-semibold uppercase tracking-[0.2em]"
      >
        {dict.notFound.cta}
      </Link>
    </main>
  );
}
