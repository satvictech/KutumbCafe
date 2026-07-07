const items = [
  "Freshly Brewed Coffee",
  "Wood-Fired Pizzas",
  "All-Day Breakfast",
  "Cosy Family Seating",
  "Live Weekend Music",
  "Free Wi-Fi",
  "Pure Veg & Non-Veg",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-espresso/10 bg-espresso py-4">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
            {items.map((item) => (
              <span
                key={item + dup}
                className="flex items-center whitespace-nowrap px-6 text-sm font-medium uppercase tracking-widest text-cream/80"
              >
                {item}
                <span className="ml-6 text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
