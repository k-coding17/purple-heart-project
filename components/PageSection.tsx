import type { ReactNode } from "react";

type PageSectionProps = {
  /** Anchor target for links such as `/about#origin`. */
  id?: string;
  title?: string;
  /** Small label above the title. */
  eyebrow?: string;
  /** Short paragraph under the title. */
  intro?: ReactNode;
  /**
   * "split" puts the title in a left column beside the content (text sections).
   * "stack" puts the title above full-width content (grids and lists).
   */
  layout?: "split" | "stack";
  /** "navy" is used for dark call-to-action bands. */
  tone?: "paper" | "sand" | "navy";
  /** Center the heading and intro in a stacked section. */
  align?: "start" | "center";
  children: ReactNode;
};

/** One band of a sub-page: shared background, width, spacing, and heading style. */
export default function PageSection({
  id,
  title,
  eyebrow,
  intro,
  layout = "split",
  tone = "paper",
  align = "start",
  children,
}: PageSectionProps) {
  const hasHeading = Boolean(title || intro);
  const isDark = tone === "navy";
  const isCentered = layout === "stack" && align === "center";
  const backgrounds = {
    paper: "bg-paper",
    sand: "bg-brand-light",
    navy: "bg-brand-dark text-white",
  };

  return (
    <section
      id={id}
      className={`scroll-mt-20 px-6 py-16 sm:px-8 md:py-20 ${backgrounds[tone]}`}
    >
      <div
        className={`mx-auto max-w-6xl ${
          layout === "split"
            ? "grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16"
            : ""
        }`}
      >
        {hasHeading && (
          <div className={isCentered ? "text-center" : undefined}>
            {eyebrow && (
              <p className={`mb-3 text-sm font-semibold uppercase tracking-wide ${isDark ? "text-maple" : "text-accent"}`}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className={`text-3xl font-semibold tracking-tight md:text-4xl ${isDark ? "text-white" : "text-brand"}`}>
                {title}
              </h2>
            )}
            {intro && (
              <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${isDark ? "text-on-dark-muted" : "text-brand-mid"} ${isCentered ? "mx-auto" : ""}`}>
                {intro}
              </p>
            )}
          </div>
        )}
        <div className={layout === "stack" && hasHeading ? "mt-10" : undefined}>
          {children}
        </div>
      </div>
    </section>
  );
}
