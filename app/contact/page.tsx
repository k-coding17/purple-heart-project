import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Purple Heart Project. We're here for veterans, families, volunteers, and supporters.",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(253) 381-4113",
    sub: "Leave a message and we'll get back to you",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@ThePurpleHeartProject.org",
    sub: "We respond within 1–2 business days",
  },
  {
    icon: MapPin,
    label: "Mailing Address",
    value: "P.O. Box 61",
    sub: "Hilo, HI 96721",
  },
];

const fieldLabel = "mb-1.5 block text-base font-medium text-brand";
const fieldInput =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-base text-brand placeholder:text-brand-mid focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent";
const smallLabel =
  "text-sm font-semibold uppercase tracking-wide text-brand-mid";

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us">
        Whether you&rsquo;re a veteran, supporter, volunteer, or press —
        we&rsquo;d love to hear from you.
      </PageHeader>

      <PageSection layout="stack">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          {/* Contact form */}
          <div>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-brand md:text-3xl">
              Send Us a Message
            </h2>
            <form className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={fieldLabel}>First Name</label>
                  <input type="text" className={fieldInput} />
                </div>
                <div>
                  <label className={fieldLabel}>Last Name</label>
                  <input type="text" className={fieldInput} />
                </div>
              </div>
              <div>
                <label className={fieldLabel}>Email</label>
                <input type="email" className={fieldInput} />
              </div>
              <div>
                <label className={fieldLabel}>I am a…</label>
                <select className={fieldInput}>
                  <option value="">Select one</option>
                  <option>Combat-Wounded Veteran (Scholarship Inquiry)</option>
                  <option>Family Member / Caregiver</option>
                  <option>Supporter / Donor</option>
                  <option>Volunteer / Bench Brigade</option>
                  <option>Nominating a Veteran (Blue Chip)</option>
                  <option>Media / Press</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className={fieldLabel}>Message</label>
                <textarea
                  rows={5}
                  className={`${fieldInput} resize-none`}
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-accent py-3.5 font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-brand md:text-3xl">
              Get in Touch
            </h2>
            <div className="space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent-light">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 text-accent"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p className={`mb-0.5 ${smallLabel}`}>{item.label}</p>
                      <p className="font-semibold text-brand">{item.value}</p>
                      <p className="text-base text-brand-mid">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Crisis note */}
            <div className="mt-10 rounded-lg border border-line bg-brand-light p-6">
              <p className="mb-1 font-semibold text-brand">Are You in Crisis?</p>
              <p className="text-base leading-relaxed text-brand">
                If you or a veteran you know is in crisis, please call the{" "}
                <strong>Veterans Crisis Line at 988 (Press 1)</strong> or text{" "}
                <strong>838255</strong>. Help is available 24/7.
              </p>
            </div>

            {/* Follow us */}
            <div className="mt-8">
              <p className={`mb-3 ${smallLabel}`}>Follow Us</p>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-semibold text-accent hover:underline"
              >
                X (Twitter) →
              </a>
            </div>
          </div>
        </div>
      </PageSection>
    </>
  );
}
