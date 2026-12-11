import { formatAmount } from "~/lib/clinic";

// Barlow has no ₹ glyph. Rather than let the browser borrow one mid-word, the
// sign is set small and raised in the system face, as a currency mark, and
// the digits stay in Barlow.
export default function Rupees({ amount, className = "" }: { amount: number; className?: string }) {
  return (
    <span className={`whitespace-nowrap ${className}`}>
      <span className="mr-[0.08em] align-[0.12em] text-[0.62em] font-semibold not-italic [font-family:system-ui,sans-serif]">
        ₹
      </span>
      {formatAmount(amount)}
    </span>
  );
}
