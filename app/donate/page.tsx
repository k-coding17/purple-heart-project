import type { Metadata } from "next";
import { Heart, RefreshCw, Megaphone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Ways to Donate",
  description:
    "Support the Purple Heart Project with a one-time or recurring donation. Every dollar helps combat-wounded veterans find peace through woodworking.",
};

const givingOptions = [
  {
    icon: Heart,
    title: "Make a Donation",
    description:
      "A one-time gift of any amount directly funds scholarships, hand tools, materials, and programs for combat-wounded veterans.",
    cta: "Donate Now",
    href: "#one-time",
  },
  {
    icon: RefreshCw,
    id: "monthly",
    title: "Monthly Giving",
    description:
      "Become a sustaining supporter. Monthly gifts provide reliable, ongoing funding that lets us plan programs and serve more veterans.",
    cta: "Give Monthly",
    href: "#monthly",
  },
  {
    icon: Megaphone,
    id: "spread",
    title: "Get the Word Out",
    description:
      "Share the PHP story on social media, forward our emails, or hand out flyers. Awareness helps us reach the veterans who need us.",
    cta: "Download Flyers",
    href: "/about#flyers",
  },
];

const amounts = [25, 50, 100, 250, 500, 1000];

export default function DonatePage() {
  return (
    <>
      <PageHeader title="Ways to Donate">
        Your support gives combat-wounded veterans access to the peace and joy
        of hand tool woodworking.
      </PageHeader>

      {/* Quick donate widget */}
      <PageSection id="one-time" layout="stack">
        <div className="mx-auto max-w-lg rounded-lg border border-line bg-white p-5 text-center sm:p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-brand md:text-3xl">
            Make a Donation
          </h2>
          <p className="mt-2 text-base text-brand-mid">
            Purple Heart Project is a 501(c)(3) nonprofit. Your gift is
            tax-deductible.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 min-[360px]:grid-cols-3">
            {amounts.map((amount) => (
              <button
                key={amount}
                className="rounded-md border border-line py-3 font-semibold text-brand transition-colors hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                ${amount}
              </button>
            ))}
          </div>
          <input
            type="number"
            placeholder="Or enter a custom amount"
            aria-label="Or enter a custom amount"
            className="mt-6 w-full min-w-0 rounded-md border border-line px-3 py-3.5 text-center text-base text-brand placeholder:text-brand-mid focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button className="mt-6 w-full rounded-md bg-donate py-3.5 text-lg font-bold text-white transition-colors hover:bg-donate-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-donate">
            Donate Now
          </button>
          <p className="mt-4 text-sm text-brand-mid">
            Secure payment processing. You will receive a receipt via email.
          </p>
        </div>
      </PageSection>

      {/* Other ways to give */}
      <PageSection title="More Ways to Help" layout="stack" tone="sand">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {givingOptions.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.title}
                id={"id" in option ? option.id : undefined}
                className="flex scroll-mt-24 flex-col rounded-lg border border-line bg-white p-6 sm:p-8"
              >
                <Icon
                  aria-hidden="true"
                  className="mb-5 h-8 w-8 text-accent"
                  strokeWidth={1.5}
                />
                <h3 className="mb-2 text-lg font-semibold text-brand">
                  {option.title}
                </h3>
                <p className="mb-6 text-base leading-relaxed text-brand-mid">
                  {option.description}
                </p>
                <a
                  href={option.href}
                  className="mt-auto self-start text-base font-semibold text-accent underline underline-offset-4 transition-colors hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {option.cta} →
                </a>
              </div>
            );
          })}
        </div>
      </PageSection>
    </>
  );
}
