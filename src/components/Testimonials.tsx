import Reveal from "./Reveal";
import { reviews } from "@/lib/data";

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-gold" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-espresso py-24 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Loved by locals
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            Don’t just take our word for it
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-3xl bg-espresso-800 p-7 ring-1 ring-cream/10">
                <Stars n={r.stars} />
                <blockquote className="mt-4 flex-1 leading-relaxed text-cream/85">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-cream/10 pt-4">
                  <p className="font-semibold text-cream">{r.name}</p>
                  <p className="text-sm text-gold">{r.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
