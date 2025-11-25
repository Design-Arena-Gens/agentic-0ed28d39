import React from "react";

type CardProps = {
  title?: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
};

export default function Card({
  title,
  subtitle,
  className,
  children,
  footer
}: CardProps) {
  return (
    <section
      className={[
        "card p-4 transition hover:shadow-md hover:shadow-brand-500/10",
        "hover:-translate-y-0.5",
        className ?? ""
      ].join(" ")}
    >
      {(title || subtitle) && (
        <header className="mb-3">
          {title && <h3 className="font-bold text-lg">{title}</h3>}
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </header>
      )}
      <div>{children}</div>
      {footer && <footer className="mt-4">{footer}</footer>}
    </section>
  );
}

