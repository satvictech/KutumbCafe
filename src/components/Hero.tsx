import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background */}
      <Image
        src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=2000&q=80"
        alt="Warm interior of The Kutumb Cafe"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-16">
        <div className="max-w-2xl">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-gold/40 bg-espresso/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold backdrop-blur-sm">
            ⭐ Best Cafe in Nangloi
          </span>

          <h1
            className="reveal mt-6 font-display text-5xl font-bold leading-[1.05] text-cream sm:text-6xl md:text-7xl"
            style={{ animationDelay: "0.1s" }}
          >
            Where Nangloi
            <br />
            <span className="text-gold">feels like family.</span>
          </h1>

          <p
            className="reveal mt-6 max-w-xl text-lg leading-relaxed text-cream/85"
            style={{ animationDelay: "0.2s" }}
          >
            Kutumb means <em className="text-gold not-italic">family</em>. Step
            in for great coffee, wholesome food and a warm corner that’s been
            the neighbourhood’s favourite meeting spot since 2019.
          </p>

          <div
            className="reveal mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <Link
              href="/menu"
              className="rounded-full bg-clay px-7 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-clay/30 transition-all hover:-translate-y-0.5 hover:bg-clay-600"
            >
              Explore the Menu
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-cream/40 bg-cream/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur-sm transition-all hover:bg-cream/20"
            >
              Reserve a Table
            </Link>
          </div>

          <div
            className="reveal mt-10 flex items-center gap-4 text-cream/80"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex -space-x-3">
              {[
                "1494790108377-be9c29b29330",
                "1500648767791-00dcc994a43e",
                "1438761681033-6461ffad8d80",
              ].map((id) => (
                <span
                  key={id}
                  className="h-9 w-9 overflow-hidden rounded-full border-2 border-cream/80"
                >
                  <Image
                    src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=80&q=80`}
                    alt=""
                    width={36}
                    height={36}
                    className="h-full w-full object-cover"
                  />
                </span>
              ))}
            </div>
            <p className="text-sm">
              <span className="font-semibold text-cream">4.8/5</span> from
              12,000+ happy guests
            </p>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-cream/60 md:block">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
