import type { Metadata } from "next";
import { ExternalLink, UserRound } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Governance",
  description:
    "Meet the Purple Heart Project Board of Directors, key volunteers, and access governing documents.",
};

const boardMembers = [
  { name: "Board Member Name", title: "President / Founder" },
  { name: "Board Member Name", title: "Vice President" },
  { name: "Board Member Name", title: "Secretary" },
  { name: "Board Member Name", title: "Treasurer" },
  { name: "Board Member Name", title: "Director at Large" },
];

const keyVolunteers = [
  { name: "Volunteer Name", role: "Program Coordinator" },
  { name: "Volunteer Name", role: "Bench Brigade Lead" },
  { name: "Volunteer Name", role: "Scholarship Committee" },
  { name: "Volunteer Name", role: "Events & Outreach" },
];

const documents = [
  "Articles of Incorporation",
  "Bylaws",
  "Conflict of Interest Policy",
  "IRS Determination Letter (501c3)",
  "Annual Report",
];

const personCard =
  "flex items-center gap-4 rounded-lg border border-line bg-white p-5 text-left sm:block sm:p-6 sm:text-center";

function PersonPlaceholder() {
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-accent-light sm:mx-auto sm:mb-4">
      <UserRound aria-hidden="true" className="h-7 w-7 text-accent" strokeWidth={1.5} />
    </div>
  );
}

export default function GovernancePage() {
  return (
    <>
      <PageHeader title="Governance">
        The people and principles that guide the Purple Heart Project.
      </PageHeader>

      <PageSection id="board" title="Board of Directors" layout="stack">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
          {boardMembers.map((member, i) => (
            <div key={i} className={personCard}>
              <PersonPlaceholder />
              <div className="min-w-0">
                <p className="font-semibold text-brand">{member.name}</p>
                <p className="mt-1 text-base text-accent">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        id="volunteers"
        title="Key Volunteers"
        layout="stack"
        tone="sand"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {keyVolunteers.map((v, i) => (
            <div key={i} className={personCard}>
              <PersonPlaceholder />
              <div className="min-w-0">
                <p className="font-semibold text-brand">{v.name}</p>
                <p className="mt-1 text-base text-brand-mid">{v.role}</p>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection id="documents" title="Governing Documents">
        <p className="mb-8 leading-relaxed text-brand-mid">
          The Purple Heart Project is committed to transparency and
          accountability. Our governing documents are available for public
          review.
        </p>
        <div className="space-y-3">
          {documents.map((doc) => (
            <a
              key={doc}
              href="#"
              className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-white px-5 py-4 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="font-medium text-brand group-hover:text-accent">
                {doc}
              </span>
              <ExternalLink
                aria-hidden="true"
                size={15}
                className="shrink-0 text-brand-mid group-hover:text-accent"
              />
            </a>
          ))}
        </div>
      </PageSection>
    </>
  );
}
