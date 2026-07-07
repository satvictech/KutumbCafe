import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { gallery } from "@/lib/data";

export default function Gallery({ preview = false }: { preview?: boolean }) {
  const images = preview ? gallery.slice(0, 6) : gallery;

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
          The Vibe
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
          Every corner tells a story
        </h2>
      </div>

      <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {images.map((src, i) => (
          <Reveal
            key={src}
            delay={(i % 4) * 80}
            className={`overflow-hidden rounded-2xl ${
              i % 6 === 0 || i % 6 === 3 ? "row-span-2" : ""
            }`}
          >
            <div className="group relative h-full w-full">
              <Image
                src={src}
                alt={`The Kutumb Cafe ambience ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/0 transition-colors group-hover:bg-espresso/20" />
            </div>
          </Reveal>
        ))}
      </div>

      {preview && (
        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full border-2 border-clay px-8 py-3.5 text-sm font-semibold text-clay transition-all hover:bg-clay hover:text-cream"
          >
            View full gallery &rarr;
          </Link>
        </div>
      )}
    </section>
  );
}
