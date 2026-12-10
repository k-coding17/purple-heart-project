import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/Logo";

const footerLinks = {
  "About Us": [
    { href: "/about#what-is-php", label: "What is the PHP?" },
    { href: "/about#origin", label: "Origin Story" },
    { href: "/about#financials", label: "Financials & Reporting" },
    { href: "/news", label: "News & Media" },
    { href: "/contact", label: "Contact Us" },
  ],
  "Our Program": [
    { href: "/programs#scholarship", label: "Scholarship Application" },
    { href: "/programs#blue-chip", label: "Blue Chip Recommendation" },
    { href: "/bench-brigade", label: "Volunteer" },
    { href: "/gallery#wall-of-heroes", label: "Wall of Heroes" },
    { href: "/events", label: "Upcoming Events" },
  ],
  Governance: [
    { href: "/governance#board", label: "Board of Directors" },
    { href: "/governance#volunteers", label: "Key Volunteers" },
    { href: "/governance#documents", label: "Governing Documents" },
  ],
  "Get Involved": [
    { href: "/donate", label: "Ways to Donate" },
    { href: "/gallery", label: "Gallery" },
  ],
};

export default function Footer() {
  const linkEntries = Object.entries(footerLinks);

  return (
    <footer className="bg-brand-light border-t border-line text-brand-mid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] xl:gap-16">
          <div className="space-y-5">
            <Logo
              alwaysShowText
              imageClassName="h-[88px] w-auto"
              textClassName="text-2xl"
            />
            <p className="max-w-xs text-base leading-relaxed">
              Empowering combat-wounded veterans through woodworking and
              community — since 2016.
            </p>
            <div className="space-y-2.5 text-base">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-accent shrink-0" />
                <span>(253) 381-4113</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-accent shrink-0" />
                <span>info@ThePurpleHeartProject.org</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span>
                  P.O. Box 61
                  <br />
                  Hilo, HI 96721
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-x-10 gap-y-10 md:grid-cols-4 xl:grid-cols-[repeat(4,max-content)] xl:justify-between">
              {linkEntries.map(([heading, links]) => (
                <div key={heading}>
                  <h3 className="text-brand font-semibold text-base uppercase tracking-wide mb-4">
                    {heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-base hover:text-brand hover:underline transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Badges sit right under the link columns so no empty band opens above them. */}
            <div className="mt-10 flex flex-wrap items-center gap-4 md:justify-end">
              <a
                href="https://app.candid.org/profile/14533139/purple-heart-project-88-2217122"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 transition-opacity hover:opacity-80"
                aria-label="View Purple Heart Project on Candid (opens in new tab)"
              >
                <Image
                  src="/candid-platinum-2026.png"
                  alt="Candid Platinum Transparency 2026"
                  width={225}
                  height={225}
                  className="h-36 w-36 object-contain"
                />
              </a>
              <a
                href="https://www.charitynavigator.org/ein/882217122"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 transition-opacity hover:opacity-80"
                aria-label="View Purple Heart Project on Charity Navigator (opens in new tab)"
              >
                <Image
                  src="/four-star-rating-2026.png"
                  alt="Charity Navigator Four-Star Rating"
                  width={1801}
                  height={1801}
                  className="h-36 w-36 object-contain"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-brand-mid">
          <p>
            © {new Date().getFullYear()} Purple Heart Project. All rights
            reserved.
          </p>
          <p>US 501(c)3 Non-Profit Organization</p>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="hover:text-brand transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-brand transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
