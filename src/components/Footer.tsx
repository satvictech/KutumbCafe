import Link from "next/link";
import Logo from "./Logo";

const socials = ["Instagram", "Facebook", "Zomato", "Swiggy"];

export default function Footer() {
  return (
    <footer className="bg-espresso pb-8 pt-16 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-5 text-sm leading-relaxed text-cream/60">
              Where Nangloi comes together over great coffee and wholesome food.
              Made with warmth, served like family.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
                <li><Link href="/about" className="hover:text-gold">About</Link></li>
                <li><Link href="/menu" className="hover:text-gold">Menu</Link></li>
                <li><Link href="/gallery" className="hover:text-gold">Gallery</Link></li>
                <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Follow
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
                {socials.map((s) => (
                  <li key={s}>
                    <a href="#" className="hover:text-gold">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} The Kutumb Cafe, Nangloi. All rights reserved.</p>
          <p>
            Website crafted by{" "}
            <span className="font-semibold text-gold">SatvicTech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
