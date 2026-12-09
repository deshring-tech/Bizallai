import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

/** Marketing header. Business pages deliberately carry no product chrome. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[color:var(--color-hairline)] bg-[color:var(--color-canvas)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1080px] items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="brand-bg grid h-7 w-7 place-items-center rounded-lg text-[15px] font-bold">
            {SITE_NAME.charAt(0)}
          </span>
          <span className="font-semibold tracking-tight">{SITE_NAME}</span>
        </Link>

        {/* On a phone the secondary links wrap, so only the action survives. */}
        <nav className="flex items-center gap-1 text-[14px] whitespace-nowrap">
          <Link
            href="/demo"
            className="hidden rounded-lg px-3 py-2 hover:bg-[color:var(--color-raised)] sm:block"
          >
            Example
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg px-2.5 py-2 hover:bg-[color:var(--color-raised)] sm:px-3"
          >
            Sign in
          </Link>
          <Link
            href="/create"
            className="brand-bg ml-1 rounded-xl px-3.5 py-2 text-[13px] font-semibold sm:px-4 sm:text-[14px]"
          >
            Build my page
          </Link>
        </nav>
      </div>
    </header>
  );
}
