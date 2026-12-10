import type { Metadata } from "next";
import { ImageIcon, UserRound } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the Purple Heart Project gallery — the Wall of Heroes and bench delivery pictures from 2023 to 2025.",
};

const deliveryYears = ["2025", "2024", "2023"];

const placeholderTiles = Array.from({ length: 6 }, (_, i) => i + 1);

/** Empty photo slot, shared by the wall and the delivery grids. */
const placeholderTile =
  "flex items-center justify-center rounded-lg border border-line bg-white text-center";

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery">
        Honoring our warriors and celebrating the community that supports them.
      </PageHeader>

      <PageSection
        id="wall-of-heroes"
        title="Wall of Heroes"
        intro="The Purple Heart Project honors the combat-wounded veterans we serve. This wall is dedicated to their service, their sacrifice, and their resilience."
        layout="stack"
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {placeholderTiles.map((i) => (
            <div key={i} className={`aspect-square flex-col p-3 ${placeholderTile}`}>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-accent-light">
                <UserRound aria-hidden="true" className="h-6 w-6 text-accent" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-medium text-brand">Veteran Name</p>
              <p className="text-sm text-brand-mid">Branch • Year</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-base text-brand-mid">
          Photos and stories will be displayed here. Contact us to add a veteran
          to the Wall of Heroes.
        </p>
      </PageSection>

      {/* Bench Delivery sections by year */}
      {deliveryYears.map((year, index) => (
        <PageSection
          key={year}
          id={year}
          title={`${year} Bench Delivery Pictures`}
          intro={`Moments from the ${year} bench delivery season — veterans receiving their hand-crafted benches from the Bench Brigade.`}
          layout="stack"
          tone={index % 2 === 0 ? "sand" : "paper"}
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
            {placeholderTiles.map((i) => (
              <div key={i} className={`aspect-video px-1 ${placeholderTile}`}>
                <div>
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-accent-light sm:mb-3 sm:h-12 sm:w-12">
                    <ImageIcon aria-hidden="true" className="h-6 w-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm text-brand-mid">
                    {year} Delivery Photo {i}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </PageSection>
      ))}
    </>
  );
}
