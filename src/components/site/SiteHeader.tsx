"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { goldButtonClass } from "@/components/ui";
import { sitePath } from "@/lib/paths";

const LINKS = [
  { hash: "#journey", label: "The journey" },
  { hash: "#why", label: "Why attend" },
  { hash: "#included", label: "Included" },
  { hash: "#itinerary", label: "Itinerary" },
  { hash: "#pricing", label: "Pricing" },
  { hash: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !home || scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${solid ? "bg-navy-950/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Exploza home" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Page">
          {LINKS.map((link) => (
            <a
              key={link.hash}
              href={home ? link.hash : sitePath(`/${link.hash}`)}
              className="text-sm text-white/80 transition-colors hover:text-gold-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/booking" className={`${goldButtonClass} px-3 sm:px-4`}>
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book your seat</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-0 top-[4.5rem] z-50 overflow-y-auto bg-navy-950 px-6 py-8 lg:hidden">
          <ul className="space-y-2">
            {LINKS.map((link) => (
              <li key={link.hash}>
                <a
                  href={home ? link.hash : sitePath(`/${link.hash}`)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-white/10 font-display text-3xl text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/booking" className={`${goldButtonClass} mt-8 w-full`} onClick={() => setOpen(false)}>
            Book your seat
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
