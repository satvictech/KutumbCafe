import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { menuCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu & Prices · The Kutumb Cafe, Nangloi",
  description:
    "Explore the full Kutumb Cafe menu — coffee, all-day breakfast, starters, mains, pizza, pasta and desserts, with prices.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Freshly Made, Fairly Priced"
        title="Our Menu"
        subtitle="Everything is made to order. Prices are inclusive — no surprises at the table."
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="mx-auto max-w-4xl px-5 py-20">
        {/* Legend */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-6 text-sm text-espresso/60">
          <span className="flex items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-sm border border-green-600">
              <span className="h-2 w-2 rounded-full bg-green-600" />
            </span>
            Pure Veg
          </span>
          <span className="flex items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-sm border border-red-600">
              <span className="h-2 w-2 rounded-full bg-red-600" />
            </span>
            Non-Veg
          </span>
        </div>

        <div className="space-y-16">
          {menuCategories.map((cat) => (
            <Reveal key={cat.title}>
              <div>
                <div className="flex items-baseline gap-4">
                  <h2 className="font-display text-3xl font-bold text-espresso">
                    {cat.title}
                  </h2>
                  <span className="h-px flex-1 bg-espresso/15" />
                </div>
                {cat.note && (
                  <p className="mt-2 text-sm italic text-clay">{cat.note}</p>
                )}

                <ul className="mt-6 divide-y divide-espresso/10">
                  {cat.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div className="flex gap-3">
                        <span
                          className={`mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                            item.veg ? "border-green-600" : "border-red-600"
                          }`}
                          aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              item.veg ? "bg-green-600" : "bg-red-600"
                            }`}
                          />
                        </span>
                        <div>
                          <h3 className="font-semibold text-espresso">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-sm text-espresso/60">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-display text-lg font-bold text-clay">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-14 text-center text-sm text-espresso/50">
          Prices in ₹ and inclusive of taxes. Menu subject to seasonal
          availability.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
