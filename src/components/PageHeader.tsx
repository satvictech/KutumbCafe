import Image from "next/image";
import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden">
      <Image src={image} alt="" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/70 to-espresso/40" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-32">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 font-display text-4xl font-bold text-cream sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-xl text-lg text-cream/80">{subtitle}</p>
        )}
        <nav className="mt-5 flex items-center gap-2 text-sm text-cream/60">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-cream/90">{title}</span>
        </nav>
      </div>
    </section>
  );
}
