import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { highlights } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Image collage */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80"
              alt="Barista preparing coffee at The Kutumb Cafe"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden aspect-square w-44 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:block">
            <Image
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=500&q=80"
              alt="Guests enjoying a meal together"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -left-4 -top-6 hidden rounded-2xl bg-clay px-5 py-4 text-cream shadow-xl sm:block">
            <p className="font-display text-3xl font-bold">7+</p>
            <p className="text-xs uppercase tracking-widest text-cream/80">
              Years serving
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={120}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
            Our Story
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-espresso sm:text-5xl">
            More than a cafe — a second home.
          </h2>
          <p className="mt-5 leading-relaxed text-espresso/70">
            The Kutumb Cafe was born from a simple idea: that the best food is
            the kind you share. Nestled in the heart of Nangloi, we’ve grown
            into the neighbourhood’s favourite gathering place — for first
            dates, family dinners, study sessions and everything in between.
          </p>
          <p className="mt-4 leading-relaxed text-espresso/70">
            Every dish is made fresh, every cup is poured with care, and every
            guest leaves as part of the <span className="font-semibold text-clay">kutumb</span>.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-clay hover:text-clay-600"
          >
            Read our full story &rarr;
          </Link>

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
      </div>
    </section>
  );
}
