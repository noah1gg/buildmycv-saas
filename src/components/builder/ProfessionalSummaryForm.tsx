"use client";

import { useLanguage } from "@/providers/LanguageProvider";
import { Card, CardContent } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function ProfessionalSummaryForm({ value, onChange }: Props) {
  const { t } = useLanguage();

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {t("builder.professionalSummary")}
        </h3>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t("builder.summaryPlaceholder")}
          rows={4}
        />
      </CardContent>
    </Card>
  );
}
