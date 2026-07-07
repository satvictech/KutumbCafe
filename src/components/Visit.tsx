import Reveal from "./Reveal";
import ReservationForm from "./ReservationForm";

const info = [
  {
    label: "Find us",
    value: "Main Rohtak Road, Nangloi, New Delhi – 110041",
    icon: "📍",
  },
  { label: "Call us", value: "+91 98XXX XXXXX", icon: "📞" },
  { label: "Open daily", value: "Mon–Sun · 9:00 AM – 11:00 PM", icon: "🕘" },
  { label: "Email", value: "hello@thekutumbcafe.in", icon: "✉️" },
];

const perks = [
  "No pre-payment",
  "Instant confirmation call",
  "Free to cancel",
  "Groups welcome",
];

export default function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-6xl px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
          Reserve Your Table
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-espresso sm:text-5xl">
          Save your spot at Kutumb
        </h2>
        <p className="mt-4 text-espresso/70">
          Weekends fill up fast. Book in under a minute — it’s free, and we’ll
          call to confirm.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-espresso/70">
          {perks.map((p) => (
            <span key={p} className="flex items-center gap-1.5">
              <span className="text-clay">✓</span> {p}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        {/* Reservation form */}
        <Reveal className="lg:col-span-3">
          <ReservationForm />
        </Reveal>

        {/* Info + map */}
        <Reveal delay={120} className="lg:col-span-2">
          <div className="flex h-full flex-col gap-5">
            <div className="rounded-3xl bg-cream-100 p-7 ring-1 ring-espresso/5">
              <h3 className="font-display text-xl font-bold text-espresso">
                Or just drop by
              </h3>
              <dl className="mt-5 space-y-4">
                {info.map((row) => (
                  <div key={row.label} className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg">{row.icon}</span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-clay">
                        {row.label}
                      </dt>
                      <dd className="mt-0.5 text-sm text-espresso/85">
                        {row.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="min-h-[220px] flex-1 overflow-hidden rounded-3xl ring-1 ring-espresso/5">
              <iframe
                title="The Kutumb Cafe location"
                src="https://www.google.com/maps?q=Nangloi,+New+Delhi&output=embed"
                className="h-full min-h-[220px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
