import { Link } from "@remix-run/react";
import { ArrowRight, Phone, RotateCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { site } from "~/data/site";
import { formatAmount, type BuyOption, type Extra } from "~/lib/clinic";
import Rupees from "./rupees";

/** The Razorpay button, or a phone number when online booking is not open. */
export function BookButton({
  payLink,
  amount,
  className = "",
}: {
  payLink?: string;
  amount?: number;
  className?: string;
}) {
  if (!payLink) {
    return (
      <a href={`tel:${site.phone.tel}`} className={`btn btn-ink ${className}`}>
        <Phone size={16} aria-hidden="true" />
        Call to book
      </a>
    );
  }
  return (
    <a href={payLink} rel="noopener" className={`btn btn-accent ${className}`}>
      {amount ? (
        <>
          Book now · <Rupees amount={amount} />
        </>
      ) : (
        "Book now"
      )}
      <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}

function OptionPrice({ option }: { option: BuyOption }) {
  return (
    <span className="shrink-0 text-right">
      <Rupees amount={option.amount} className="text-lg font-semibold" />
      {(option.note || option.unit) && (
        <span className="block text-xs text-gravel">
          {[option.note, option.unit].filter(Boolean).join(" ")}
        </span>
      )}
    </span>
  );
}

function ExtraRow({ extra }: { extra: Extra }) {
  return (
    <li className="flex items-baseline justify-between gap-4 text-sm">
      <span>
        {extra.label}
        {extra.duration && <span className="text-gravel">, {extra.duration.toLowerCase()}</span>}
      </span>
      <span className="shrink-0 font-semibold">
        {extra.amount === 0 ? (
          <>
            Free
            {extra.worth ? (
              <span className="ml-1 font-normal text-gravel">(worth ₹{formatAmount(extra.worth)})</span>
            ) : null}
          </>
        ) : (
          <Rupees amount={extra.amount} />
        )}
      </span>
    </li>
  );
}

// The purchase panel on a clinic page. The options are the same items the
// clinic's Razorpay page lists, so picking one here tells the rider what to
// pick there and what it costs before they leave the site.
export default function BuyBox({
  options,
  extras,
  payLink,
}: {
  options: BuyOption[];
  extras: Extra[];
  payLink?: string;
}) {
  const [chosen, setChosen] = useState<string>();
  const selected = options.length === 1 ? options[0] : options.find((o) => o.id === chosen);

  return (
    <div>
      {options.length > 1 ? (
        <fieldset>
          <legend className="eyebrow">Choose an option</legend>
          <div className="mt-3 space-y-2">
            {options.map((option) => (
              <label
                key={option.id}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-ink/15 px-4 py-3 transition-colors hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-bone has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="option"
                    value={option.id}
                    checked={chosen === option.id}
                    onChange={() => setChosen(option.id)}
                    className="size-4 accent-ink focus-visible:outline-none"
                  />
                  <span>
                    <span className="block font-semibold leading-tight">{option.label}</span>
                    {option.detail && <span className="block text-sm text-gravel">{option.detail}</span>}
                  </span>
                </span>
                <OptionPrice option={option} />
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        options[0] && (
          <div>
            <p className="eyebrow">What you pay</p>
            <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-ink/15 px-4 py-3">
              <span>
                <span className="block font-semibold leading-tight">{options[0].label}</span>
                {options[0].detail && <span className="block text-sm text-gravel">{options[0].detail}</span>}
              </span>
              <OptionPrice option={options[0]} />
            </div>
          </div>
        )
      )}

      {extras.length > 0 && (
        <div className="mt-5">
          <p className="eyebrow">Extras at checkout</p>
          <ul className="mt-2 space-y-1.5">
            {extras.map((extra) => (
              <ExtraRow key={extra.label} extra={extra} />
            ))}
          </ul>
        </div>
      )}

      <BookButton payLink={payLink} amount={selected?.amount} className="mt-6 w-full" />
      {payLink && (
        <p className="mt-3 text-center text-xs leading-relaxed text-gravel">
          {options.length > 1
            ? "On the Razorpay page, pick the same option and the number of riders, then pay."
            : "You pay on the Razorpay page."}
        </p>
      )}

      <ul className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-sm">
        <li className="flex gap-3">
          <ShieldCheck size={18} aria-hidden="true" className="shrink-0 text-gravel" />
          Secure payment by Razorpay
        </li>
        <li className="flex gap-3">
          <RotateCcw size={18} aria-hidden="true" className="shrink-0 text-gravel" />
          <span>
            Cancel at least 48 hours ahead for a refund.{" "}
            <Link to="/policy#courses" className="link">
              Refund policy
            </Link>
          </span>
        </li>
        <li className="flex gap-3">
          <Phone size={18} aria-hidden="true" className="shrink-0 text-gravel" />
          <span>
            Questions about dates? Call{" "}
            <a href={`tel:${site.phone.tel}`} className="link">
              {site.phone.display}
            </a>
          </span>
        </li>
      </ul>
    </div>
  );
}
