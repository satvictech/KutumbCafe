import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Visit from "@/components/Visit";
import Reveal from "@/components/Reveal";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Reservations · The Kutumb Cafe, Nangloi",
  description:
    "Find us in Nangloi, check our hours, or reserve a table at The Kutumb Cafe. We'd love to host you.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Say Hello"
        title="Contact Us"
        subtitle="Reserve a table, plan an event, or just drop by — we're always happy to see you."
        image="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80"
      />

      <Visit />

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-24">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
            Good to Know
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
            Frequently asked
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={(i % 4) * 70}>
              <details className="group rounded-2xl bg-cream-100 p-6 ring-1 ring-espresso/5 [&_summary]:list-none">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-espresso">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-espresso/70">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
