export default function Logo({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const ink = light ? "#fbf3e7" : "#241813";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="19" fill="#b4491f" />
        <circle cx="20" cy="20" r="19" stroke="#f2b544" strokeWidth="1.5" />
        {/* coffee cup */}
        <path
          d="M12 16h13v6a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-6Z"
          fill="#fbf3e7"
        />
        <path
          d="M25 17.5h1.8a2.7 2.7 0 0 1 0 5.4H25"
          stroke="#fbf3e7"
          strokeWidth="1.8"
          fill="none"
        />
        {/* steam */}
        <path
          d="M16 8.5c1.2 1 1.2 2.3 0 3.3M20 8c1.2 1 1.2 2.3 0 3.3"
          stroke="#f2b544"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="leading-none">
        <span
          className="block font-display text-lg font-bold tracking-tight"
          style={{ color: ink }}
        >
          The Kutumb
        </span>
        <span
          className="block text-[0.62rem] font-semibold uppercase tracking-[0.35em]"
          style={{ color: light ? "#f2b544" : "#b4491f" }}
        >
          Cafe · Nangloi
        </span>
      </span>
    </span>
  );
}
