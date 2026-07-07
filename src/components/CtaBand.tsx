import Image from "next/image";
import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80"
        alt="A table set for friends at The Kutumb Cafe"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-clay/85" />
      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center text-cream">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">
          Your table is waiting.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-cream/90">
          Bring your kutumb along for great food, warm coffee and even warmer
          company. We can’t wait to host you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-cream px-8 py-3.5 text-sm font-semibold text-clay shadow-lg transition-all hover:-translate-y-0.5"
          >
            Reserve a Table
          </Link>
          <Link
            href="/menu"
            className="rounded-full border border-cream/50 px-8 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-cream/10"
          >
            Browse the Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
