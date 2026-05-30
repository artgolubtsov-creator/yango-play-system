// V3-local payment marks — no pill chrome, just the brand glyphs lined up.
// Mirrors the set in app/_components/PaymentLogos.tsx but strips background +
// border so the marks sit naked on the page.

export function V3PaymentMarks({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-6 ${className}`}
      aria-label="Accepted payment methods"
    >
      <span role="img" aria-label="Visa" className="inline-flex items-center h-6">
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontStyle: "italic",
            fontWeight: 800,
            letterSpacing: -0.5,
            fontSize: 18,
            color: "#fff",
          }}
        >
          VISA
        </span>
      </span>

      <span role="img" aria-label="Mastercard" className="inline-flex items-center h-6">
        <svg width="34" height="22" viewBox="0 0 28 18" aria-hidden>
          <circle cx="10" cy="9" r="7" fill="#EB001B" />
          <circle cx="18" cy="9" r="7" fill="#F79E1B" />
          <path
            d="M14 3.5 A7 7 0 0 1 14 14.5 A7 7 0 0 1 14 3.5 Z"
            fill="#FF5F00"
          />
        </svg>
      </span>

      <span role="img" aria-label="American Express" className="inline-flex items-center h-6">
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 800,
            fontSize: 13,
            letterSpacing: 0.6,
            color: "#fff",
            textTransform: "uppercase",
          }}
        >
          AmEx
        </span>
      </span>

      <span role="img" aria-label="Apple Pay" className="inline-flex items-center h-6 gap-1">
        <svg width="13" height="15" viewBox="0 0 11 13" fill="none" aria-hidden>
          <path
            d="M8.7 6.9c0-1.5 1.2-2.2 1.3-2.3-.7-1-1.8-1.2-2.2-1.2-.9-.1-1.8.6-2.3.6-.5 0-1.2-.6-2-.5-1 0-2 .6-2.5 1.5-1.1 1.8-.3 4.6.8 6.1.5.7 1.1 1.5 1.9 1.5.8 0 1.1-.5 2-.5s1.2.5 2 .5c.8 0 1.4-.7 1.9-1.5.6-.9.9-1.7.9-1.8-.1 0-1.7-.7-1.8-2.4zM6.9 2.5C7.3 2 7.6 1.3 7.5.6 6.9.6 6.2 1 5.8 1.5 5.4 1.9 5 2.7 5.1 3.3c.7.1 1.4-.3 1.8-.8z"
            fill="#fff"
          />
        </svg>
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            fontSize: 15,
            color: "#fff",
            letterSpacing: -0.2,
          }}
        >
          Pay
        </span>
      </span>

      <span role="img" aria-label="Tabby" className="inline-flex items-center h-6">
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 800,
            fontSize: 15,
            color: "#3BFFAA",
            letterSpacing: -0.3,
          }}
        >
          tabby
        </span>
      </span>
    </div>
  );
}
