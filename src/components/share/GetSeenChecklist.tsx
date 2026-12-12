"use client";

import { useCallback, useEffect, useState } from "react";
import { whatsappLink } from "@/lib/format";

type Props = {
  url: string;
  businessName: string;
  /** Ticks are remembered per page, so the list is still useful on a later visit. */
  businessId?: string;
};

type Step = {
  id: string;
  title: string;
  why: string;
  action: string;
  href?: (url: string, businessName: string) => string;
  copies?: boolean;
};

/*
  A page nobody sees is the commonest way this product fails for an owner: the
  page is fine, no customer ever reaches it, and it is gone within a month. So
  the moment after publishing is spent on distribution, not congratulation.

  Google first on purpose — people already search "gym near me", and a link on
  a Business Profile reaches them at the moment of intent. A link in a bio only
  reaches people who already follow the business.
*/
const STEPS: Step[] = [
  {
    id: "google",
    title: "Add it to your Google listing",
    why: "Where people search for businesses like yours. This brings the most customers.",
    action: "Open Google Business",
    href: () => "https://business.google.com/",
  },
  {
    id: "whatsapp",
    title: "Send it to your customers",
    why: "Your existing customers are the first to book again.",
    action: "Share on WhatsApp",
    href: (url, businessName) => whatsappLink("", `${businessName} — book or see prices here: ${url}`),
  },
  {
    id: "bio",
    title: "Put it in your Instagram bio",
    why: "Turns profile visitors into enquiries instead of dead ends.",
    action: "Copy link",
    copies: true,
  },
];

function storageKey(businessId: string): string {
  return `bizpage:promo:v1:${businessId}`;
}

export function GetSeenChecklist({ url, businessName, businessId }: Props) {
  const [done, setDone] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!businessId) return;
    try {
      const raw = window.localStorage.getItem(storageKey(businessId));
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) setDone(parsed.filter((id): id is string => typeof id === "string"));
    } catch {
      /* storage is unavailable; the list still works, it just forgets */
    }
  }, [businessId]);

  const toggle = useCallback(
    (id: string) => {
      setDone((current) => {
        const next = current.includes(id)
          ? current.filter((item) => item !== id)
          : [...current, id];

        if (businessId) {
          try {
            window.localStorage.setItem(storageKey(businessId), JSON.stringify(next));
          } catch {
            /* nothing to remember it with */
          }
        }
        return next;
      });
    },
    [businessId],
  );

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      setCopied(false);
    }
  }, [url]);

  const remaining = STEPS.length - done.length;

  return (
    <div className="card p-4">
      <h2 className="font-medium">Now get it seen</h2>
      <p className="mt-0.5 text-[13px] text-[color:var(--color-muted)]">
        {remaining === 0
          ? "All done. Customers can find you in all three places."
          : `A page only works if customers reach it. ${remaining} left.`}
      </p>

      <ul className="mt-3 space-y-2">
        {STEPS.map((step) => {
          const isDone = done.includes(step.id);

          return (
            <li
              key={step.id}
              className={`rounded-xl border p-3 ${
                isDone ? "border-[color:var(--color-hairline)] opacity-60" : "brand-border"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <input
                  id={`step-${step.id}`}
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggle(step.id)}
                  className="mt-0.5 h-4 w-4 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <label htmlFor={`step-${step.id}`} className="block text-[14px] font-medium">
                    {step.title}
                  </label>
                  <p className="mt-0.5 text-[12px] text-[color:var(--color-muted)]">{step.why}</p>

                  {step.copies ? (
                    <button
                      type="button"
                      onClick={() => void copyLink()}
                      className="mt-2 rounded-lg border border-[color:var(--color-hairline)] px-3 py-1.5 text-[13px] font-medium"
                    >
                      {copied ? "Copied" : step.action}
                    </button>
                  ) : (
                    <a
                      href={step.href?.(url, businessName) ?? url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        // Following the link is the action, so tick it for them.
                        if (!isDone) toggle(step.id);
                      }}
                      className="mt-2 inline-block rounded-lg border border-[color:var(--color-hairline)] px-3 py-1.5 text-[13px] font-medium"
                    >
                      {step.action}
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
