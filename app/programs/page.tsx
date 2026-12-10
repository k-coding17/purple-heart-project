import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Apply for a Purple Heart Project woodworking scholarship or submit a Blue Chip Recommendation for a deserving combat-wounded veteran.",
};

const eligibility = [
  "Physically and/or mentally combat-wounded veteran",
  "Still experiencing negative effects of combat (PTSD, TBI, physical injury, etc.)",
  "U.S. military veteran (any branch)",
  "Willing to commit to the full program duration",
];

const recommendationItems = [
  "Veteran's name and branch of service",
  "Brief description of their combat-related challenges",
  "Why you believe the PHP program would help them",
  "Your contact information and relationship to the veteran",
];

function ChecklistCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8 rounded-lg border border-line bg-white p-7">
      <h3 className="text-lg font-semibold text-brand">{title}</h3>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-base text-brand">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const primaryButton =
  "inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-dark";

export default function ProgramsPage() {
  return (
    <>
      <PageHeader title="Programs">
        Connecting combat-wounded veterans with the healing power of hand tool
        woodworking through scholarships and community nominations.
      </PageHeader>

      <PageSection
        id="scholarship"
        eyebrow="For Veterans"
        title="Scholarship Application"
      >
        <div className="space-y-4 leading-relaxed text-brand-mid">
          <p>
            The Purple Heart Project Scholarship covers the full cost of
            attending a PHP woodworking program — including tools, materials,
            instruction, and in some cases travel and lodging — for eligible
            combat-wounded veterans.
          </p>
          <p>
            Our programs are designed specifically for veterans who are still
            suffering from the physical and mental effects of combat. No prior
            woodworking experience is required — just a willingness to engage
            with the process.
          </p>
        </div>

        <ChecklistCard title="Eligibility Requirements" items={eligibility} />

        <div className="mt-8">
          <Link href="/contact" className={primaryButton}>
            Apply Now — Contact Us to Get Started
          </Link>
        </div>
      </PageSection>

      <PageSection
        id="blue-chip"
        eyebrow="For Supporters"
        title="Submit a Blue Chip Recommendation"
        tone="sand"
      >
        <div className="space-y-4 leading-relaxed text-brand-mid">
          <p>
            Do you know a combat-wounded veteran who would benefit from the
            Purple Heart Project? Submit a Blue Chip Recommendation to nominate
            them for a scholarship.
          </p>
          <p>
            Blue Chip nominations can come from fellow veterans, family members,
            healthcare providers, VSOs, or anyone in the community who knows a
            veteran who is still struggling with the effects of combat.
          </p>
        </div>

        <ChecklistCard
          title="What to Include in Your Recommendation"
          items={recommendationItems}
        />

        <div className="mt-8">
          <Link href="/contact" className={primaryButton}>
            Submit a Blue Chip Recommendation
          </Link>
        </div>
      </PageSection>
    </>
  );
}
