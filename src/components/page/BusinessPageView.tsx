import Link from "next/link";
import { About } from "@/components/page/About";
import { ActionSection } from "@/components/page/ActionSection";
import { Gallery } from "@/components/page/Gallery";
import { Hero } from "@/components/page/Hero";
import { Reviews } from "@/components/page/Reviews";
import type { Business } from "@/lib/domain/business";
import { clientEnv } from "@/lib/env";
import { SITE_NAME } from "@/lib/site";
import { themeStyle } from "@/lib/theme";

type Props = {
  business: Business;
  /** Rendered inside a dashboard preview, where the footer link is noise. */
  hideFooter?: boolean;
  /** The public example page: enquiries are simulated rather than sent. */
  demo?: boolean;
};

/**
 * The published page. Server-rendered so it loads fast on a cheap phone and is
 * fully indexable; only the plan-selection and lead form ship JavaScript.
 */
export function BusinessPageView({ business, hideFooter = false, demo = false }: Props) {
  const { profile, slug, theme } = business;

  return (
    <div style={themeStyle(theme)} className="@container mx-auto min-h-dvh max-w-[640px] bg-white pb-2">
      <Hero profile={profile} />
      <ActionSection slug={slug} profile={profile} demo={demo} />
      <About profile={profile} />
      <Gallery photos={profile.photos} businessName={profile.name} />
      <Reviews reviews={profile.reviews} />

      {hideFooter ? null : (
        <footer className="flex items-center justify-center gap-3 px-5 py-10 text-center text-[12px] text-[color:var(--color-muted)]">
          {/* Every published page markets the product to its own visitors. */}
          <Link href="/?ref=page-footer" className="underline underline-offset-2">
            Made with {SITE_NAME}
          </Link>

          {/*
            Anyone can publish a page here, so anyone looking at one needs a way
            to tell us it is a scam or an impersonation. A mailto needs no
            backend, which means it works from the first day it is live.
          */}
          {clientEnv.NEXT_PUBLIC_CONTACT_EMAIL ? (
            <a
              href={`mailto:${clientEnv.NEXT_PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
                `Report page: ${slug}`,
              )}`}
              className="underline underline-offset-2"
            >
              Report
            </a>
          ) : null}
        </footer>
      )}
    </div>
  );
}
