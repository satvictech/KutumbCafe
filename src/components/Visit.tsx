import Reveal from "./Reveal";

const info = [
  { label: "Address", value: "Main Rohtak Road, Nangloi, New Delhi – 110041" },
  { label: "Phone", value: "+91 98XXX XXXXX" },
  { label: "Hours", value: "Mon–Sun · 9:00 AM – 11:00 PM" },
  { label: "Email", value: "hello@thekutumbcafe.in" },
];

export default function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-6xl px-5 py-24">
      <div className="overflow-hidden rounded-[2rem] bg-cream-100 shadow-sm ring-1 ring-espresso/5">
        <div className="grid md:grid-cols-2">
          {/* Info + reservation */}
          <Reveal className="p-8 sm:p-12">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
              Visit Us
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-espresso">
              Come say hello
            </h2>
            <p className="mt-3 text-espresso/70">
              Walk in any day of the week, or book ahead for the weekend rush.
              We’d love to have you at the table.
            </p>

            <dl className="mt-8 space-y-5">
              {info.map((row) => (
                <div key={row.label} className="flex flex-col">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-clay">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-espresso/85">{row.value}</dd>
                </div>
              ))}
            </dl>

            <form className="mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Your name"
                className="flex-1 rounded-full border border-espresso/15 bg-cream px-5 py-3 text-sm text-espresso outline-none placeholder:text-espresso/40 focus:border-clay"
              />
              <button
                type="submit"
                className="rounded-full bg-clay px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-clay-600"
              >
                Reserve
              </button>
            </form>
            <p className="mt-2 text-xs text-espresso/50">
              Demo form — connect it to your booking system to go live.
            </p>
          </Reveal>

          {/* Map */}
          <div className="min-h-[320px]">
            <iframe
              title="The Kutumb Cafe location"
              src="https://www.google.com/maps?q=Nangloi,+New+Delhi&output=embed"
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
