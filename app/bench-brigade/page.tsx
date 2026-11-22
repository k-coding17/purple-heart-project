import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Hammer, Package, ImageIcon } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Bench Brigade",
  description:
    "The Bench Brigade builds and delivers hand-crafted benches to combat-wounded veterans as a symbol of honor, remembrance, and community.",
};

const deliveryYears = [
  { year: "2025", href: "/gallery#2025" },
  { year: "2024", href: "/gallery#2024" },
  { year: "2023", href: "/gallery#2023" },
];

const steps = [
  {
    icon: Hammer,
    step: "1",
    title: "Volunteers Build",
    description:
      "Community woodworkers use traditional hand tools to build sturdy, beautiful benches following PHP plans and specifications.",
  },
  {
    icon: Package,
    step: "2",
    title: "Benches Are Delivered",
    description:
      "Completed benches are delivered directly to combat-wounded veterans, often in a ceremony that honors their service.",
  },
  {
    icon: ImageIcon,
    step: "3",
    title: "Stories Are Shared",
    description:
      "Delivery pictures and veteran stories are shared in our gallery so the community can see the impact of their work.",
  },
];

const resources = [
  "Bench Building Plans (PDF)",
  "Recommended Hand Tool List",
  "Wood Species & Specifications",
  "Step-by-Step Assembly Guide",
  "Finishing & Delivery Checklist",
  "Bench Brigade FAQ",
];

export default function BenchBrigadePage() {
  return (
    <>
      <PageHeader title="Bench Brigade">
        Building benches. Honoring heroes. Strengthening community.
      </PageHeader>

      <PageSection id="about" title="About the Bench Brigade">
        <div className="space-y-5 leading-relaxed text-brand-mid">
          <p>
            The Bench Brigade is a community initiative of the Purple Heart
            Project in which volunteers — woodworkers, veterans, and supporters
            — come together to build and deliver hand-crafted wooden benches to
            combat-wounded veterans.
          </p>
          <p>
            Each bench is a tangible symbol: a reminder to the veteran receiving
            it that they are honored, remembered, and never alone. The act of
            building and delivering the bench creates connection between
            veterans and the communities that support them.
          </p>
          <p>
            The Bench Brigade also gives community woodworkers a way to
            contribute their skills in a deeply meaningful way — building
            something real for someone who sacrificed everything.
          </p>
        </div>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Get Involved <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </PageSection>

      <PageSection title="How It Works" layout="stack" tone="sand">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-line bg-white p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent font-serif text-xl font-semibold text-white">
                    {item.step}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6 text-accent"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-brand-mid">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </PageSection>

      <PageSection id="resources" title="Bench Builders Resources">
        <p className="mb-8 leading-relaxed text-brand-mid">
          Everything you need to build a bench for the Bench Brigade — plans,
          tool lists, wood specifications, and assembly guides.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {resources.map((resource) => (
            <a
              key={resource}
              href="#"
              className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-white px-5 py-4 transition-colors hover:border-accent"
            >
              <span className="text-base font-medium text-brand group-hover:text-accent">
                {resource}
              </span>
              <span className="shrink-0 text-sm font-medium text-brand-mid group-hover:text-accent">
                Download
              </span>
            </a>
          ))}
        </div>
      </PageSection>

      {/* Delivery pictures links */}
      <PageSection
        id="deliveries"
        title="Bench Delivery Pictures"
        intro="See the smiles, the handshakes, and the moments of connection when veterans receive their benches."
        layout="stack"
        tone="navy"
        align="center"
      >
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          {deliveryYears.map((y) => (
            <Link
              key={y.year}
              href={y.href}
              className="rounded-md border border-maple/50 px-6 py-3.5 text-center text-base font-semibold text-maple transition-colors hover:border-maple hover:bg-maple/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maple"
            >
              {y.year} Deliveries
            </Link>
          ))}
        </div>
      </PageSection>
    </>
  );
}
