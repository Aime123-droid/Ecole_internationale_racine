import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

interface SectionTitleProps {
  titleKey: string;
  subtitleKey?: string;
  className?: string;
}

export function SectionTitle({ titleKey, subtitleKey, className }: SectionTitleProps) {
  const { t } = useTranslation();

  return (
    <div className={className}>
      <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
        {t(titleKey)}
      </h2>
      {subtitleKey && (
        <p className="mt-2 text-brand-main font-medium text-sm tracking-wide uppercase">
          {t(subtitleKey)}
        </p>
      )}
      <div className="w-16 h-1 bg-brand-accent mt-4" />
    </div>
  );
}

export function Breadcrumb({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1 text-xs text-brand-dark/60 mb-2">
      <ArrowRight size={14} strokeWidth={2} />
      <span>{label}</span>
    </div>
  );
}
