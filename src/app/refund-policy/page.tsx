import Link from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { goldButtonClass } from "@/components/ui";
import { REFUND_SECTIONS } from "@/lib/content";

export default function RefundPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-paper pt-24 pb-16">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">
            Exploza Travels · Canton Fair 2027
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-navy-950 sm:text-5xl">
            Refund, cancellation & force majeure policy
          </h1>
          <p className="mt-4 text-sm leading-7 text-ink/75">
            This summary reflects the official Exploza Travels policy for Canton Fair 2027 participants. It forms part of the booking agreement and is read with applicable Indian law, including the Consumer Protection Act, 2019. Statutory rights are never waived.
          </p>

          <div className="mt-10 space-y-8">
            {REFUND_SECTIONS.map((section) => (
              <section key={section.title} className="border-t border-line pt-6">
                <h2 className="font-display text-2xl text-navy-950">{section.title}</h2>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/75">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border border-line bg-ivory px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-ink/75">
              Questions before you book? Contact the Manjeri desk, then continue to the booking form.
            </p>
            <Link href="/booking" className={goldButtonClass}>
              Book your seat
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
