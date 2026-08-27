import { ReactNode } from "react";

export function PageShell({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={`mx-auto px-4 py-12 md:px-6 md:py-16 ${wide ? "max-w-[90rem]" : "max-w-content"}`}>
      {children}
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-10 md:mb-12">
      <p className="page-kicker">{kicker}</p>
      <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink mt-3 leading-tight">{title}</h1>
      {description && <p className="mt-4 max-w-3xl text-slate text-base md:text-lg leading-relaxed">{description}</p>}
      {children}
    </header>
  );
}

export function PageSection({
  title,
  label,
  children,
  className = "",
}: {
  title: string;
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-12 md:mt-16 ${className}`}>
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl md:text-3xl text-ink">{title}</h2>
        {label && <span className="page-kicker">{label}</span>}
      </div>
      {children}
    </section>
  );
}
