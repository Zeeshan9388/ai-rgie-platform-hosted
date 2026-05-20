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
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">{title}</p>
        <h2 className="text-2xl font-semibold text-white">{description}</h2>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
