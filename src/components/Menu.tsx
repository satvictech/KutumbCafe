import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { featured } from "@/lib/data";

export default function Menu() {
  return (
    <section id="menu" className="bg-cream-100 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
            Guest Favourites
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
            A menu made to be shared
          </h2>
          <p className="mt-4 text-espresso/70">
            From the perfect cup to hearty mains and indulgent desserts — here’s
            what keeps Nangloi coming back.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 100}>
              <article className="group h-full overflow-hidden rounded-3xl bg-cream shadow-sm ring-1 ring-espresso/5 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-clay px-3 py-1 text-xs font-semibold text-cream">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-espresso">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-display text-lg font-bold text-clay">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/65">
                    {item.desc}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full border-2 border-clay px-8 py-3.5 text-sm font-semibold text-clay transition-all hover:bg-clay hover:text-cream"
          >
            See the full menu &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
