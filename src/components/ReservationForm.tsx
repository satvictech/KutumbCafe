"use client";

import { useState } from "react";

const times = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
];

const occasions = [
  "Casual dining",
  "Birthday",
  "Anniversary",
  "Family get-together",
  "Business meeting",
  "Other",
];

const fieldClass =
  "w-full rounded-xl border border-espresso/15 bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-espresso/40 focus:border-clay focus:ring-2 focus:ring-clay/20";

export default function ReservationForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl bg-espresso p-10 text-center text-cream">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-3xl text-espresso">
          ✓
        </div>
        <h3 className="mt-6 font-display text-3xl font-bold">
          Table request received!
        </h3>
        <p className="mt-3 max-w-sm text-cream/75">
          Thank you — someone from the Kutumb family will call you shortly to
          confirm your booking. We can’t wait to host you.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-8 rounded-full border border-cream/40 px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
        >
          Make another booking
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-3xl bg-cream p-7 shadow-sm ring-1 ring-espresso/5 sm:p-9"
    >
      <h3 className="font-display text-2xl font-bold text-espresso">
        Book your table
      </h3>
      <p className="mt-1 text-sm text-espresso/60">
        Free to book · Instant confirmation call · No pre-payment
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso/60">
            Full name
          </label>
          <input required type="text" placeholder="e.g. Priya Sharma" className={fieldClass} />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso/60">
            Phone
          </label>
          <input required type="tel" placeholder="+91 90000 00000" className={fieldClass} />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso/60">
            Guests
          </label>
          <select required defaultValue="" className={fieldClass}>
            <option value="" disabled>Party size</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
            <option value="9+">9+ (large group)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso/60">
            Date
          </label>
          <input required type="date" className={fieldClass} />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso/60">
            Time
          </label>
          <select required defaultValue="" className={fieldClass}>
            <option value="" disabled>Pick a slot</option>
            {times.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso/60">
            Occasion <span className="font-normal normal-case text-espresso/40">(optional)</span>
          </label>
          <select defaultValue="" className={fieldClass}>
            <option value="">Just a meal out</option>
            {occasions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-clay px-7 py-4 text-sm font-semibold text-cream shadow-lg shadow-clay/25 transition-all hover:-translate-y-0.5 hover:bg-clay-600"
      >
        Reserve My Table →
      </button>
      <p className="mt-3 text-center text-xs text-espresso/50">
        Demo form — connect it to your booking system or WhatsApp to go live.
      </p>
    </form>
  );
}
