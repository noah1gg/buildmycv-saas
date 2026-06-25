"use client";

import type { ExperienceItem } from "@/types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { Card, CardContent } from "@/components/ui/Card";
import { useLanguage } from "@/providers/LanguageProvider";

interface Props {
  items: ExperienceItem[];
  onChange: (items: ExperienceItem[]) => void;
  errors?: Record<string, Partial<Record<keyof ExperienceItem, string>>>;
}

export function ExperienceForm({ items, onChange, errors = {} }: Props) {
  const { t } = useLanguage();

  function addItem() {
    const newItem: ExperienceItem = {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    onChange([...items, newItem]);
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof ExperienceItem, value: unknown) {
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
            {t("builder.experience")}
          </h3>
          <Button variant="outline" size="sm" onClick={addItem} className="gap-1.5">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {t("builder.addExperience")}
          </Button>
        </div>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            {t("builder.addExperience")}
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
                    label={t("builder.company")}
                    value={item.company}
                    onChange={(e) => updateItem(item.id, "company", e.target.value)}
                    error={errors[item.id]?.company}
                  />
                  <Input
                    label={t("builder.position")}
                    value={item.position}
                    onChange={(e) => updateItem(item.id, "position", e.target.value)}
                    error={errors[item.id]?.position}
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
                    disabled={item.current}
                  />
                </div>
                <Switch
                  label={t("builder.current")}
                  checked={item.current}
                  onChange={(v) => updateItem(item.id, "current", v)}
                />
                <Textarea
                  label={t("builder.description")}
                  value={item.description}
                  onChange={(e) =>
                    updateItem(item.id, "description", e.target.value)
                  }
                  rows={3}
                />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
