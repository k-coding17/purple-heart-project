import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Upcoming Events",
  description:
    "Stay up to date with Purple Heart Project events, workshops, bench deliveries, and fundraisers.",
};

const events = [
  {
    date: "May 10, 2026",
    title: "Spring Woodworking Workshop",
    location: "Hilo, HI",
    description:
      "A week-long hand tool woodworking scholarship program for combat-wounded veterans. Applications closed — check back for the next session.",
    type: "Workshop",
  },
  {
    date: "June 14, 2026",
    title: "Bench Brigade Build Day",
    location: "Portland, OR",
    description:
      "Community volunteers come together to build benches for upcoming veteran deliveries. All skill levels welcome.",
    type: "Bench Brigade",
  },
  {
    date: "July 4, 2026",
    title: "Bench Delivery Ceremony",
    location: "Sacramento, CA",
    description:
      "Annual Independence Day bench delivery ceremony honoring combat-wounded veterans in the Sacramento area.",
    type: "Delivery",
  },
];

const typeColors: Record<string, string> = {
  Workshop: "bg-accent-light text-accent",
  "Bench Brigade": "bg-maple/30 text-brand",
  Delivery: "bg-brand-dark/10 text-brand-dark",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Upcoming Events">
        Workshops, build days, bench deliveries, and community gatherings.
      </PageHeader>

      {/* Events list */}
      <PageSection layout="stack">
        {events.length > 0 && (
          <ul className="border-b border-line">
            {events.map((event) => (
              <li
                key={event.title}
                className="grid gap-4 border-t border-line py-8 md:grid-cols-[1fr_2fr] md:gap-16"
              >
                <div className="space-y-2 text-base text-brand-mid">
                  <p className="flex items-center gap-2 font-semibold text-brand">
                    <Calendar
                      aria-hidden="true"
                      size={14}
                      className="text-accent"
                    />
                    {event.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin
                      aria-hidden="true"
                      size={14}
                      className="text-accent"
                    />
                    {event.location}
                  </p>
                </div>
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      typeColors[event.type] ?? "bg-brand-light text-brand-mid"
                    }`}
                  >
                    {event.type}
                  </span>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand">
                    {event.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-brand-mid">
                    {event.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {events.length === 0 && (
          <div className="py-16 text-center text-brand-mid">
            <Calendar
              aria-hidden="true"
              size={40}
              className="mx-auto mb-4 opacity-30"
            />
            <p>No upcoming events at this time. Check back soon.</p>
          </div>
        )}
      </PageSection>

      {/* Stay updated CTA */}
      <PageSection title="Stay Updated" tone="sand">
        <p className="max-w-md leading-relaxed text-brand-mid">
          Want to be notified of future workshops, build days, and events? Reach
          out and we&rsquo;ll add you to our mailing list.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Contact Us <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </PageSection>
    </>
  );
}
