import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Hammer,
  Users,
  Quote,
  BadgeCheck,
  Flag,
  Landmark,
  User,
  Megaphone,
  Sprout,
  Handshake,
} from "lucide-react";
import Sponsors from "@/components/Sponsors";
import NewsletterSignup from "@/components/NewsletterSignup";

const testimonials = [
  {
    quote:
      "You have not only taught me how to work wood with hand tools, but you have also shown me how to work through my PTSD. Thank you for that. That is something I can never repay you in any lifetime. My wife told me that since I started using only hand tools, I have become more relaxed and that my nightmares have been reduced.",
    attribution: "PHP Scholarship Recipient",
  },
  {
    quote:
      "You suddenly find yourself in a really disruptive life that you're not used to visiting. Things are different. Life is different. Woodworking and using hand tools has been a turning point for me facing daily battles of recovery from combat.",
    attribution: "Mark, Army Veteran, Idaho",
  },
  {
    quote:
      "PTSD and TBI aren't visible. A lot of people think maybe some are faking it because you can't see physical scars or missing limbs, but that is so far from the truth. Everything we've done this week with learning woodworking has contributed to not only helping me regain some of the peace I have been missing in my life, but it has given me a sense of being valuable and able to do something.",
    attribution: "Bill, Army Veteran, Nebraska",
  },
];

const helpWays = [
  {
    icon: Heart,
    title: "Give",
    description:
      "Fund a veteran's week in the shop, a premium hand-tool kit, or the lumber for a bench. Every dollar goes to the program.",
    href: "/donate",
    cta: "Ways to give",
  },
  {
    icon: Handshake,
    title: "Volunteer & the Bench Brigade",
    description:
      "Past students return to assist in class. Bench Brigade volunteers build and hand-deliver a workbench to each graduate's home.",
    href: "/bench-brigade",
    cta: "Get involved",
  },
  {
    icon: Megaphone,
    title: "Spread the word",
    description:
      "Tell a veteran who needs this. Bring the PHP to your civic club, VFW, or American Legion post with ready-made materials.",
    href: "/about#flyers",
    cta: "Downloadable materials",
  },
];

const credentials = [
  {
    icon: BadgeCheck,
    label: "US 501(c)3 Non-Profit Organization",
  },
  {
    icon: Flag,
    label: "Canadian Registered Charity",
  },
  {
    icon: Landmark,
    label: "US Federal Tax ID 88-2217122",
  },
];

const highlights = [
  {
    icon: Hammer,
    title: "Hand Tool Woodworking",
    description:
      "Traditional hand-tool woodworking offers combat-wounded veterans a rewarding blend of therapeutic, emotional, and practical benefits. Shaping wood with only hand tools—without the dust, danger, and noise of power tools—focuses the mind and develops skills. It can be transformative by helping veterans address combat trauma, rebuild confidence, and experience a renewed sense of purpose and connection.",
  },
  {
    icon: Sprout,
    title: "Healing Through Craft",
    description:
      "The quiet, focused practice of crafting wood by hand provides a calming, meditative outlet for veterans coping with the lasting effects of combat. The deliberate pace of hand-tool work offers a peaceful respite and channels anxious energy into purposeful, creative action. Many veterans report reduced nightmares, greater relaxation, and a sense of peace after engaging in this craft.",
  },
  {
    icon: Users,
    title: "Community and Connection",
    description:
      "PHP provides selected combat-wounded veterans with free woodworking training retreats and tools. Training alongside other combat-wounded peers who “get it” — strengthens resilience and fosters long-term support networks. Continued connection after training reminds veterans that they remain part of a community and are never alone or forgotten.",
  },
];

const veteranStories: {
  id: string;
  name: string;
  beforeSrc?: string;
  afterSrc?: string;
}[] = [
  { id: "story-1", name: "Veteran name" },
  { id: "story-2", name: "Veteran name" },
  { id: "story-3", name: "Veteran name" },
];

/** Repeated so one loop is wider than the screen and the drift has no gap. */
const storyLoop = [...veteranStories, ...veteranStories];
const marqueeStories = [...storyLoop, ...storyLoop];

/** Update both values once a year, after the year's scholarships are awarded. */
const scholarshipStat = { count: 43, year: 2026 };

const journeyLinks = [
  { href: "/about", label: "Learn More about PHP" },
  { href: "/programs", label: "Explore our Program" },
  { href: "/programs#scholarship", label: "Apply for a PHP scholarship" },
];

const newsItems = [
  {
    date: "April 15, 2026",
    title: "Spring 2026 Scholarship Recipients Announced",
    href: "/news",
  },
  {
    date: "March 5, 2026",
    title: "2026 Bench Brigade Build Day Recap",
    href: "/news",
  },
  {
    date: "January 28, 2026",
    title: "PHP Earns Platinum Seal of Transparency from Candid",
    href: "/news",
  },
];

/** Shared look for section headings on light backgrounds. */
const sectionHeading =
  "text-3xl font-semibold tracking-tight text-brand md:text-4xl";

/** Text link with an arrow, used for secondary actions. */
const arrowLink =
  "inline-flex items-center gap-2 text-base font-semibold text-accent underline-offset-4 hover:underline";

/** Outlined button for the links under "What PHP Does"; quieter than the filled Apply and Donate buttons. */
const outlineButton =
  "inline-flex items-center gap-2 rounded-md border-2 border-accent bg-white px-5 py-2.5 text-base font-semibold text-accent transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Round icon badge used by the icon rows on the homepage. */
const iconCircle =
  "flex h-16 w-16 shrink-0 items-center justify-center rounded-full";

function StoryPhoto({
  label,
  src,
}: {
  label: "Before" | "After";
  src?: string;
}) {
  return (
    <figure>
      <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-dashed border-brand-mid/30 bg-brand-light">
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 768px) 200px, 40vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-2 text-center">
            <User className="h-8 w-8 text-brand-mid" strokeWidth={1.5} />
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-mid">
              {label} photo
            </span>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-center text-sm font-semibold uppercase tracking-wide text-brand">
        {label}
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-dark [--hero-photo-height:min(80vw,26rem)] [--hero-photo-top:max(-11vw,-3.625rem)] md:[--hero-photo-top:min(-4rem,-5.75vw)]">
        {/* Lift the photo's empty backdrop above the frame to keep more of the bench. */}
        <div className="absolute inset-x-0 top-[var(--hero-photo-top)] h-[var(--hero-photo-height)] md:bottom-0 md:h-auto">
          <Image
            src="/hero-workbench.png"
            alt="Hand tools, wood shavings, and military memorabilia on a workbench"
            fill
            preload
            className="object-cover object-[right_top] xl:object-[85%_top]"
            sizes="100vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-brand-dark to-transparent md:hidden"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-r from-brand from-8% via-brand/70 to-transparent md:block xl:via-[40%] xl:to-[52%]"
        />
        <div className="relative mx-auto flex min-h-[33rem] max-w-7xl items-end px-6 pb-12 pt-[calc(var(--hero-photo-height)+var(--hero-photo-top))] sm:px-8 md:min-h-[34rem] md:items-center md:py-20 xl:min-h-[max(34rem,34vw)]">
          <div className="max-w-xl">
            <span
              aria-hidden="true"
              className="mb-6 block h-1 w-14 rounded-full bg-maple"
            />
            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Serving Combat-Wounded Veterans
            </h1>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-on-dark-muted md:text-lg">
              Empowering combat-wounded veterans through woodworking and
              community
            </p>
            <Link
              href="/programs#scholarship"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-maple px-6 py-3.5 text-base font-semibold text-brand-dark transition-colors hover:bg-maple-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Apply Now <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="border-b border-line bg-brand-light px-6 py-5 sm:px-8">
        <ul className="mx-auto grid w-fit gap-3 sm:grid-flow-col sm:items-center sm:gap-x-6 lg:gap-x-12">
          {credentials.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label} className="flex items-center gap-3">
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <span className="text-base font-semibold leading-snug text-brand">
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* What PHP Does */}
      <section className="bg-paper px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-brand md:text-5xl">
              What PHP Does
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-mid md:text-lg">
              We introduce physically and mentally combat-wounded veterans, still
              suffering from the negative effects of combat to the joy and peace
              that can be found through the therapy of traditional hand tool
              woodworking. We achieve this by providing combat-wounded veterans
              with woodworking training, hand tools, workbenches, and a lifelong
              community so they may find peace through craft and know they are
              never alone or forgotten.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {journeyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={outlineButton}>
                    {link.label} <ArrowRight aria-hidden="true" size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-maple/45"
            />
            {/* Blank until a dedicated photo is chosen for this section. */}
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-lg border border-dashed border-brand-mid/30 bg-brand-light"
              role="img"
              aria-label="Photo placeholder"
            />
          </div>
        </div>
      </section>

      {/* Who is PHP — the people behind the program. Draft layout: text and photo are placeholders until Luther sends them. */}
      <section className="bg-brand-light px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-16">
          <div className="relative order-last md:order-first">
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-3 translate-y-3 rounded-lg bg-accent/15"
            />
            <div
              className="relative flex aspect-[4/3] flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-dashed border-brand-mid/30 bg-paper"
              role="img"
              aria-label="Photo placeholder"
            >
              <Users
                aria-hidden="true"
                className="h-10 w-10 text-brand-mid"
                strokeWidth={1.5}
              />
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-mid">
                Photo of the PHP people
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-brand md:text-5xl">
              Who is PHP
            </h2>
            <p className="mt-5 text-base italic leading-relaxed text-brand-mid md:text-lg">
              [Luther&apos;s words go here: who is behind PHP, how it started,
              and the instructors and volunteers who make it happen. Two or
              three sentences.]
            </p>
            <p className="mt-6 font-serif text-lg text-brand">
              — Name, Title
            </p>
            <Link href="/about" className={`mt-8 ${outlineButton}`}>
              Meet the People Behind PHP{" "}
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* In Their Words */}
      <section className="bg-brand-dark px-6 py-16 text-white sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            In Their Words
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14 lg:gap-20">
            <figure className="border-l-2 border-maple pl-5 md:pl-7">
              <Quote
                aria-hidden="true"
                className="mb-4 h-7 w-7 text-maple"
                strokeWidth={1.5}
              />
              <blockquote className="font-serif text-2xl leading-snug md:text-[1.75rem]">
                {testimonials[0].quote}
              </blockquote>
              <figcaption className="mt-5 text-base font-semibold text-maple-light">
                {testimonials[0].attribution}
              </figcaption>
            </figure>
            <div className="grid gap-6">
              {testimonials.slice(1).map((item) => (
                <figure
                  key={item.attribution}
                  className="border-t border-white/20 pt-4"
                >
                  <blockquote className="text-base leading-relaxed text-on-dark-muted">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-3 text-base font-semibold text-maple-light">
                    {item.attribution}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-brand-light px-6 py-14 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-brand/10">
          <div>
            <p className="font-serif text-6xl font-semibold text-accent md:text-7xl">
              260
            </p>
            <p className="mt-3 font-semibold text-brand">
              Combat-wounded Veterans
            </p>
            <p className="mt-1 text-base text-brand-mid">Served since 2026</p>
          </div>
          <div>
            <p className="font-serif text-6xl font-semibold text-accent md:text-7xl">
              {scholarshipStat.count}
            </p>
            <p className="mt-3 font-semibold text-brand">PHP Scholarships</p>
            <p className="mt-1 text-base text-brand-mid">
              Awarded in {scholarshipStat.year}
            </p>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-paper py-16 md:py-24">
        <h2 className={`px-6 text-center ${sectionHeading}`}>Who We Serve</h2>
        <div className="story-marquee relative mt-10">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-28"
            aria-hidden="true"
          />
          <ul
            className="story-marquee-track items-stretch py-3"
            aria-label="Before and after portraits of veterans served"
          >
            {marqueeStories.map((story, index) => {
              const decorative = index >= storyLoop.length;
              return (
                <li
                  key={`${story.id}-${index}`}
                  className={`mx-3 w-72 shrink-0 ${
                    decorative ? "story-marquee-duplicate" : ""
                  }`}
                  aria-hidden={decorative || undefined}
                >
                  <article className="h-full rounded-lg border border-line bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md">
                    <div className="grid grid-cols-2 gap-3">
                      <StoryPhoto label="Before" src={story.beforeSrc} />
                      <StoryPhoto label="After" src={story.afterSrc} />
                    </div>
                    <p className="mt-4 text-center text-base font-semibold text-brand">
                      {story.name}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-8 px-6 text-center">
          <Link href="/gallery#wall-of-heroes" className={arrowLink}>
            Click here to see our Wall of Heroes we have served
          </Link>
        </div>
      </section>

      {/* What PHP Provides Combat Veterans — the one purpleheart band on the page */}
      <section className="bg-accent-deep px-6 py-16 text-white sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            What PHP Provides Combat Veterans
          </h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <span
                    className={`${iconCircle} bg-white/10 ring-1 ring-maple/50`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-8 w-8 text-maple"
                      strokeWidth={1.5}
                    />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-on-dark-muted md:text-lg">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What's New */}
      <section className="bg-paper px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <h2 className={sectionHeading}>What&apos;s New at PHP</h2>
            <Link href="/news" className={`mt-4 ${arrowLink}`}>
              View all news <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
          <ul className="border-b border-line">
            {newsItems.map((item) => (
              <li key={item.title} className="border-t border-line">
                <Link
                  href={item.href}
                  className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="shrink-0 text-sm font-medium uppercase tracking-wide text-brand-mid sm:w-36">
                    {item.date}
                  </span>
                  <span className="flex-1 text-lg font-semibold leading-snug text-brand transition-colors group-hover:text-accent">
                    {item.title}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="hidden shrink-0 self-center text-accent transition-transform group-hover:translate-x-1 sm:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How You Can Help */}
      <section className="bg-brand-light px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className={`text-center ${sectionHeading}`}>
            How You Can Help – Get Involved
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {helpWays.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col rounded-lg border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-md"
                >
                  <span className={`${iconCircle} mb-6 bg-accent-light`}>
                    <Icon
                      aria-hidden="true"
                      className="h-8 w-8 text-accent"
                      strokeWidth={1.5}
                    />
                  </span>
                  <h3 className="text-lg font-semibold text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-brand-mid">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex items-center gap-1 text-base font-semibold uppercase tracking-wide text-accent transition-all hover:gap-2"
                  >
                    {item.cta} <ArrowRight aria-hidden="true" size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stewardship */}
      <section className="bg-paper px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h2 className={sectionHeading}>
              Trusted and Transparent Stewardship
            </h2>
            <p className="mt-6 leading-relaxed text-brand-mid">
              We work hard to be worthy of your trust and are committed to
              transparency and fiscal responsibility. We are proud to be Charity
              Navigator 4-star charity, a platinum transparency rating by Candid,
              and to report that 86% of every dollar donation in 2025 was applied
              directly to support the combat-veterans we served.
            </p>
            <ul className="mt-8 flex flex-col gap-3">
              <li>
                <Link href="/about#financials" className={arrowLink}>
                  See our financials <ArrowRight aria-hidden="true" size={14} />
                </Link>
              </li>
              <li>
                <a
                  href="https://www.charitynavigator.org/ein/882217122"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={arrowLink}
                >
                  Learn about our Charity Navigator rating{" "}
                  <ArrowRight aria-hidden="true" size={14} />
                </a>
              </li>
              <li>
                <a
                  href="https://app.candid.org/profile/14533139/purple-heart-project-88-2217122"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={arrowLink}
                >
                  Learn about our Candid rating{" "}
                  <ArrowRight aria-hidden="true" size={14} />
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-white p-8 text-center md:p-10">
            <p className="font-serif text-7xl font-semibold leading-none text-accent md:text-8xl">
              86%
            </p>
            <p className="mx-auto mt-4 max-w-xs text-base leading-relaxed text-brand-mid">
              of every dollar donated in 2025 applied directly to support the
              veterans we served
            </p>
            <div className="mt-8 flex items-center justify-center gap-6 border-t border-line pt-8">
              <Image
                src="/candid-platinum-2026.png"
                alt="Candid Platinum Transparency 2026"
                width={225}
                height={225}
                className="h-24 w-auto"
              />
              <Image
                src="/four-star-rating-2026.png"
                alt="Charity Navigator Four-Star Rating"
                width={1801}
                height={1801}
                className="h-24 w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <Sponsors />

      {/* Stay in contact */}
      <section className="bg-brand-dark px-6 py-16 text-white sm:px-8 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Stay in Contact with PHP
          </h2>
          <NewsletterSignup />
          <Link
            href="/contact"
            className="mt-4 inline-flex rounded-md border border-white/40 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
