"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, apiRequest } from "@/lib/api-client";

type Props = { businessId: string; businessName: string };

/**
 * Deleting a page is the owner's half of the deletion our privacy policy
 * promises: it removes the page and, through the database's cascade, every
 * enquiry on it. Two steps rather than a browser confirm dialog, which phones
 * render inconsistently and people dismiss without reading.
 */
export function DeletePageButton({ businessId, businessName }: Props) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setPending(true);
    setError(null);

    try {
      await apiRequest(`/api/pages/${businessId}`, { method: "DELETE" });
      router.push("/dashboard");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not delete that page.");
      setPending(false);
    }
  }

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="text-[13px] text-red-600 underline underline-offset-2"
      >
        Delete this page
      </button>
    );
  }

  return (
    <div className="card border-red-200 p-4">
      <p className="text-[14px] font-medium">Delete {businessName}?</p>
      <p className="mt-1 text-[13px] text-[color:var(--color-muted)]">
        The page stops working and every enquiry on it is deleted. This cannot be undone.
      </p>

      {error ? (
        <p role="alert" className="mt-2 text-[13px] text-red-600">
          {error}
        </p>
      ) : null}

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => void remove()}
          disabled={pending}
          className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          {pending ? "Deleting…" : "Yes, delete it"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          disabled={pending}
          className="rounded-xl border border-[color:var(--color-hairline)] px-4 py-2.5 text-sm font-medium"
        >
          Keep it
        </button>
      </div>
    </div>
  );
}
