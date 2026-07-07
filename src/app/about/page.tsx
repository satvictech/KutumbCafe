import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { values, team, milestones, highlights } from "@/lib/data";

export const metadata: Metadata = {
  title: "About · The Kutumb Cafe, Nangloi",
  description:
    "The story behind Nangloi's favourite family cafe — our values, our team, and the journey since 2019.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="About Us"
        subtitle="A neighbourhood cafe built on good food, warm coffee and the feeling of family."
        image="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Story */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
              Since 2019
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-espresso sm:text-5xl">
              Born from a love of bringing people together.
            </h2>
            <p className="mt-5 leading-relaxed text-espresso/70">
              The Kutumb Cafe started with a small espresso machine, a handful
              of tables and one belief — that the best food is the kind you
              share. What began as a modest corner on Rohtak Road has grown into
              Nangloi’s favourite gathering place.
            </p>
            <p className="mt-4 leading-relaxed text-espresso/70">
              Today, whether you’re here for a quiet morning coffee, a family
              dinner or a weekend catch-up with friends, you’re part of the
              <span className="font-semibold text-clay"> kutumb</span>. That’s a
              promise we serve with every plate.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label}>
                  <p className="font-display text-3xl font-bold text-clay">
                    {h.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-espresso/60">
                    {h.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
                alt="Inside The Kutumb Cafe"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
              What We Stand For
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
              Our little promises
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 100}>
                <div className="h-full rounded-3xl bg-cream p-7 text-center shadow-sm ring-1 ring-espresso/5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-clay/10 text-2xl">
                    {v.icon}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-espresso">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/65">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-3xl px-5 py-24">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
            Our Journey
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
            From day one to today
          </h2>
        </div>
        <div className="mt-14 space-y-8">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={(i % 4) * 80}>
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-clay font-display text-sm font-bold text-cream">
                    {m.year}
                  </span>
                  {i < milestones.length - 1 && (
                    <span className="mt-2 h-full w-px flex-1 bg-espresso/15" />
                  )}
                </div>
                <p className="pt-3 leading-relaxed text-espresso/75">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-cream-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
              The Faces
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
              Meet your hosts
            </h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 120}>
                <div className="text-center">
                  <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full ring-4 ring-cream">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-espresso">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-clay">
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
