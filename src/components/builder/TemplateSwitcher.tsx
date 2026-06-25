"use client";

import type { Template } from "@/types";
import { useLanguage } from "@/providers/LanguageProvider";

const templates: { value: Template; labelKey: string }[] = [
  { value: "classic", labelKey: "builder.template.classic" },
  { value: "modern", labelKey: "builder.template.modern" },
  { value: "minimal", labelKey: "builder.template.minimal" },
  { value: "elegant", labelKey: "builder.template.elegant" },
  { value: "creative", labelKey: "builder.template.creative" },
];

interface Props {
  value: Template;
  onChange: (template: Template) => void;
}

export function TemplateSwitcher({ value, onChange }: Props) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("builder.template")}>
      {templates.map((tmpl) => (
        <button
          key={tmpl.value}
          onClick={() => onChange(tmpl.value)}
          role="radio"
          aria-checked={value === tmpl.value}
          className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            value === tmpl.value
              ? "border-primary bg-primary/10 text-primary"
              : "border-border hover:bg-accent text-muted-foreground"
          }`}
        >
          {t(tmpl.labelKey)}
        </button>
      ))}
    </div>
  );
}
