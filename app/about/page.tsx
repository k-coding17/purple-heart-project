import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the Purple Heart Project — what we do, our origin story, financials, and how we serve combat-wounded veterans through woodworking therapy.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us">
        Serving those who served — through the peace and joy of hand tool
        woodworking.
      </PageHeader>

      <PageSection id="what-is-php" title="What is the PHP?">
        <div className="space-y-5 leading-relaxed text-brand-mid">
          <p>
            The Purple Heart Project (PHP) is a nonprofit organization dedicated
            to introducing physically and mentally combat-wounded veterans —
            still suffering from the negative effects of combat — to the peace
            and joy that can be found through the therapy of traditional hand
            tool woodworking.
          </p>
          <p>
            Working with hand tools could be called quiet woodworking. To a
            combat-wounded veteran, sometimes that quiet and the focusing of the
            mind is just what he or she needs to see beyond the physical and
            mental pain of their day-to-day life.
          </p>
          <p>
            While there isn&rsquo;t actual medical data about woodworking as a
            therapy, the craft allows people to divert their anxieties in a
            creative manner, let themselves get busy on a project, and
            eventually take pride in the result of their hard work.
          </p>
        </div>
        <div className="mt-8">
          <Link
            href="/programs#scholarship"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Apply Now <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </PageSection>

      <PageSection id="origin" title="Origin Story" tone="sand">
        <div className="space-y-5 leading-relaxed text-brand-mid">
          <p>
            The Purple Heart Project was founded in 2016 with a simple but
            powerful idea: that the focused, meditative practice of hand tool
            woodworking could provide genuine healing for veterans suffering
            from the invisible wounds of war — PTSD, TBI, and the deep
            disorientation of returning to civilian life.
          </p>
          <p>
            What began as a small, passionate effort has grown into a nationally
            recognized program that has helped hundreds of combat-wounded
            veterans find peace, purpose, and community through the bond of
            woodworking.
          </p>
          <p>
            We have been helping physically and mentally combat-wounded veterans
            find the peace and joy they deserve through hand tool woodworking
            since 2016.
          </p>
        </div>
      </PageSection>

      <PageSection id="financials" title="Financials & Reporting">
        <p className="mb-8 leading-relaxed text-brand-mid">
          The Purple Heart Project is committed to full transparency. We publish
          our financial reports and governing documents so that donors,
          veterans, and the public can see exactly how contributions are used to
          serve combat-wounded veterans.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            "Annual Report",
            "Form 990",
            "Audited Financials",
            "IRS Determination Letter",
          ].map((doc) => (
            <a
              key={doc}
              href="#"
              className="group flex items-center justify-between rounded-lg border border-line bg-white px-5 py-4 transition-colors hover:border-accent"
            >
              <span className="font-medium text-brand group-hover:text-accent">
                {doc}
              </span>
              <ExternalLink
                aria-hidden="true"
                size={15}
                className="text-brand-mid group-hover:text-accent"
              />
            </a>
          ))}
        </div>
        <p className="mt-6 text-base text-brand-mid">
          Additional financial details are available on our{" "}
          <a
            href="https://app.candid.org/profile/14533139/purple-heart-project-88-2217122"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            Candid (GuideStar) profile
          </a>
          .
        </p>
      </PageSection>

      <PageSection id="flyers" title="Flyers & Info Cards" tone="sand">
        <p className="mb-8 leading-relaxed text-brand-mid">
          Download and share these materials to spread the word about the Purple
          Heart Project and help reach the veterans who need us most.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            "PHP Program Overview Flyer",
            "Scholarship Info Card",
            "Bench Brigade Flyer",
            "Donor Information Sheet",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-white px-5 py-4 transition-colors hover:border-accent"
            >
              <span className="text-base font-medium text-brand group-hover:text-accent">
                {item}
              </span>
              <span className="shrink-0 text-sm font-medium text-brand-mid group-hover:text-accent">
                Download PDF
              </span>
            </a>
          ))}
        </div>
      </PageSection>
    </>
  );
}
