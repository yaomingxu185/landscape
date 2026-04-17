import { ReactNode } from "react";

type SectionFrameProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
};

export function SectionFrame({
  eyebrow,
  title,
  description,
  action,
  children,
}: SectionFrameProps) {
  return (
    <section className="glass-panel space-y-8 p-6 md:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <p className="section-kicker">{eyebrow}</p>
          <h2 className="font-display text-3xl leading-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-white/62 md:text-base">
            {description}
          </p>
        </div>
        {action}
      </div>

      {children}
    </section>
  );
}
