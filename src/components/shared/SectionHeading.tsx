import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function SectionHeading({ title, description, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
          {title}
        </p>

        <h2 className="text-3xl font-bold text-slate-900">
          {description}
        </h2>
      </div>

      {action ? <div>{action}</div> : null}
    </div>
  );
}