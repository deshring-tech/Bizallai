import Link from "next/link";
import { BusinessPageView } from "@/components/page/BusinessPageView";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { demoBusiness } from "@/lib/demo";
import { SITE_TAGLINE } from "@/lib/site";

const STEPS = [
  {
    title: "Start from what you have",
    body: "Paste your website and we read the photos, prices and hours. No website? Describe your business in a few words.",
  },
  {
    title: "Answer two questions",
    body: "We ask only what is missing, in plain language. No templates to choose, no design decisions.",
  },
  {
    title: "Share one link",
    body: "Your prices, your photos, and a button that sends the enquiry straight to your phone.",
  },
];

/* Each claim below describes something the product does today. Keep it that way. */
const FEATURES = [
  {
    title: "Prices up front",
    body: "The first thing a customer wants to know, and the first thing they see.",
  },
  {
    title: "Enquiries to your phone",
    body: "Name and number, in your inbox and your email, with a WhatsApp reply button.",
  },
  {
    title: "A QR code for your door",
    body: "Print it for reception. Every walk-in can see your prices without asking.",
  },
  {
    title: "Ready for Google",
    body: "Each page carries the business details search engines read, so you can be found.",
  },
];

const BUSINESS_TYPES = [
  "Gyms",
  "Salons",
  "Clinics",
  "Dance studios",
  "Tutors",
  "Photographers",
  "Freelancers",
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="mx-auto grid max-w-[1080px] items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_auto]">
          <div className="text-center lg:text-left">
            <p className="eyebrow">For businesses people book</p>

            <h1 className="display mt-4 text-[40px] sm:text-[56px]">{SITE_TAGLINE}</h1>

            <p className="mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-[color:var(--color-muted)] lg:mx-0">
              Not a website with ten pages nobody reads. One page with your prices, your photos and
              a button that gets you the booking.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/create"
                className="brand-bg w-full rounded-xl px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 sm:w-auto"
              >
                Build my page — it&apos;s free
              </Link>
              <Link
                href="/demo"
                className="w-full rounded-xl border border-[color:var(--color-hairline)] px-6 py-3.5 text-center text-sm font-medium sm:w-auto"
              >
                See a real page
              </Link>
            </div>

            <p className="mt-4 text-[13px] text-[color:var(--color-muted)]">
              Live in under two minutes. No account needed to start.
            </p>
          </div>

          {/*
            The product itself, not an illustration of it. `inert` keeps the
            page's own buttons out of tab order and the accessibility tree.
          */}
          <div className="mx-auto w-[320px] lg:w-[340px]">
            <div className="device h-[600px] overflow-hidden">
              <div inert className="h-full select-none overflow-hidden">
                <BusinessPageView business={demoBusiness} hideFooter />
              </div>
            </div>
            <p className="mt-3 text-center text-[12px] text-[color:var(--color-muted)]">
              An example page. Yours is built from your own answers.
            </p>
          </div>
        </section>

        <section className="bg-[color:var(--color-sand)] py-16" aria-labelledby="how-it-works">
          <div className="mx-auto max-w-[1080px] px-5">
            <h2 id="how-it-works" className="display text-center text-[30px] sm:text-[36px]">
              Three steps, one link
            </h2>

            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="card p-6">
                  <span className="brand-tint brand-text inline-grid h-8 w-8 place-items-center rounded-full text-[14px] font-semibold">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--color-muted)]">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-[1080px] px-5 py-16" aria-labelledby="what-you-get">
          <h2 id="what-you-get" className="display text-center text-[30px] sm:text-[36px]">
            Everything a customer needs to say yes
          </h2>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li
                key={feature.title}
                className="rounded-2xl bg-[color:var(--color-raised)] p-6 sm:p-7"
              >
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--color-muted)]">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-[1080px] px-5 pb-16 text-center" aria-labelledby="built-for">
          <h2 id="built-for" className="text-xl font-semibold">
            Built for businesses people book, not browse
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {BUSINESS_TYPES.map((type) => (
              <li
                key={type}
                className="rounded-full border border-[color:var(--color-hairline)] px-4 py-2 text-[13px]"
              >
                {type}
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5 pb-20">
          <div className="brand-bg mx-auto max-w-[1080px] rounded-3xl px-6 py-14 text-center">
            <h2 className="display text-[30px] sm:text-[38px]">Your page is two minutes away</h2>
            <p className="mx-auto mt-3 max-w-[460px] text-[15px] opacity-90">
              Free to build, free to publish, and yours to share the moment it is live.
            </p>
            <Link
              href="/create"
              className="mt-8 inline-block rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[color:var(--color-ink)]"
            >
              Build my page
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
