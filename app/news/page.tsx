import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "News & Media",
  description:
    "The latest news, veteran stories, and media coverage from the Purple Heart Project.",
};

const categories = ["All", "Program Updates", "Veteran Stories", "Events", "Press", "Announcements"];

const articles = [
  {
    date: "April 15, 2026",
    category: "Program Updates",
    title: "Spring 2026 Scholarship Recipients Announced",
    excerpt:
      "The Purple Heart Project is proud to announce the recipients of the Spring 2026 woodworking scholarships — ten combat-wounded veterans who will participate in our next program.",
  },
  {
    date: "March 22, 2026",
    category: "Veteran Stories",
    title: "\"The Nightmares Have Been Reduced\" — A Veteran's Story",
    excerpt:
      "One PHP scholarship recipient shares how traditional hand tool woodworking helped him manage PTSD and rebuild a sense of calm in his daily life.",
  },
  {
    date: "March 5, 2026",
    category: "Events",
    title: "2026 Bench Brigade Build Day Recap",
    excerpt:
      "Over 40 volunteers gathered to build 12 benches for delivery to combat-wounded veterans across the Pacific Northwest.",
  },
  {
    date: "February 14, 2026",
    category: "Press",
    title: "PHP Featured in Military Times",
    excerpt:
      "The Purple Heart Project was highlighted in a Military Times feature on innovative veteran wellness programs across the country.",
  },
  {
    date: "January 28, 2026",
    category: "Announcements",
    title: "PHP Earns Platinum Seal of Transparency from Candid",
    excerpt:
      "For the third consecutive year, the Purple Heart Project has been awarded the Platinum Seal of Transparency, recognizing our commitment to accountability.",
  },
  {
    date: "January 10, 2026",
    category: "Veteran Stories",
    title: "From Afghanistan to the Workshop: Mark's Journey",
    excerpt:
      "Army Vet Mark from Idaho explains how woodworking became a turning point in facing daily battles of recovery from combat.",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageHeader title="News & Media">
        Veteran stories, program updates, and the latest from the Purple Heart
        Project.
      </PageHeader>

      {/* Category filter — sticks just below the 80px navbar */}
      <section className="sticky top-20 z-10 border-b border-line bg-paper px-6 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`shrink-0 rounded-full px-4 py-2 text-base font-medium transition-colors ${
                cat === "All"
                  ? "bg-accent text-white"
                  : "text-brand-mid hover:bg-brand-light hover:text-brand"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles */}
      <PageSection layout="stack">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-md"
            >
              <div className="flex h-44 items-center justify-center bg-brand-light">
                <span className="text-sm font-medium uppercase tracking-wide text-brand-mid">
                  {article.category}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {article.category}
                  </span>
                  <time className="text-sm text-brand-mid">{article.date}</time>
                </div>
                <h2 className="text-xl font-semibold leading-snug text-brand transition-colors group-hover:text-accent">
                  {article.title}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-brand-mid">
                  {article.excerpt}
                </p>
                <Link
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-accent transition-all group-hover:gap-2.5"
                >
                  Read more <ArrowRight aria-hidden="true" size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </>
  );
}
