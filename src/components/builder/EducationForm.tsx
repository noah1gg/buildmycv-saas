"use client";

import type { EducationItem } from "@/types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { useLanguage } from "@/providers/LanguageProvider";

interface Props {
  items: EducationItem[];
  onChange: (items: EducationItem[]) => void;
  errors?: Record<string, Partial<Record<keyof EducationItem, string>>>;
}

export function EducationForm({ items, onChange, errors = {} }: Props) {
  const { t } = useLanguage();

  function addItem() {
    const newItem: EducationItem = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
    };
    onChange([...items, newItem]);
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof EducationItem, value: string) {
    onChange(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            {t("builder.education")}
          </h3>
          <Button variant="outline" size="sm" onClick={addItem} className="gap-1.5">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {t("builder.addEducation")}
          </Button>
        </div>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            {t("builder.addEducation")}
          </p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-border p-4 space-y-3"
              >
                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.id)}
                    className="text-destructive gap-1"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    {t("builder.remove")}
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    label={t("builder.institution")}
                    value={item.institution}
                    onChange={(e) => updateItem(item.id, "institution", e.target.value)}
                    error={errors[item.id]?.institution}
                  />
                  <Input
                    label={t("builder.degree")}
                    value={item.degree}
                    onChange={(e) => updateItem(item.id, "degree", e.target.value)}
                    error={errors[item.id]?.degree}
                  />
                  <Input
                    label={t("builder.field")}
                    value={item.field}
                    onChange={(e) => updateItem(item.id, "field", e.target.value)}
                  />
                  <Input
                    label={t("builder.startDate")}
                    type="month"
                    value={item.startDate}
                    onChange={(e) => updateItem(item.id, "startDate", e.target.value)}
                    error={errors[item.id]?.startDate}
                  />
                  <Input
                    label={t("builder.endDate")}
                    type="month"
                    value={item.endDate}
                    onChange={(e) => updateItem(item.id, "endDate", e.target.value)}
                  />
                  <Input
                    label={t("builder.gpa")}
                    value={item.gpa}
                    onChange={(e) => updateItem(item.id, "gpa", e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
