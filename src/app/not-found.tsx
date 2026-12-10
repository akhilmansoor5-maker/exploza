import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { goldButtonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-navy-950 px-6 py-16 text-white">
      <div className="max-w-lg">
        <Logo />
        <h1 className="mt-10 font-display text-6xl">This page is not on the journey.</h1>
        <p className="mt-4 text-base leading-7 text-white/75">The Canton Fair 2027 prototype lives on the home page, the booking desk, and the two staff desks.</p>
        <Link href="/" className={`${goldButtonClass} mt-8`}>Back to the journey</Link>
      </div>
    </main>
  );
}
