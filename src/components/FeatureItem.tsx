import type { ReactNode } from "react";

export default function FeatureItem({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <span className="text-brand">{icon}</span>
      <h3 className="text-sm font-bold text-brand-dark sm:text-base">{title}</h3>
      <p className="text-xs text-gray-500 sm:text-sm">{subtitle}</p>
    </div>
  );
}
