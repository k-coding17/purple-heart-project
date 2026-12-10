import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  /** One or two sentences shown under the title. */
  children?: ReactNode;
};

/** Navy title band at the top of every sub-page. */
export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <section className="bg-brand-dark px-6 py-14 text-white sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <span
          aria-hidden="true"
          className="mb-6 block h-1 w-14 rounded-full bg-maple"
        />
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          {title}
        </h1>
        {children && (
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-on-dark-muted">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
