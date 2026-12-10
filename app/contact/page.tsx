import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageSection from "@/components/PageSection";
import ContactForm from "@/components/ContactForm";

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
            <ContactForm />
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
