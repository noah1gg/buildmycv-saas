"use client";

import type { LanguageItem } from "@/types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { useLanguage } from "@/providers/LanguageProvider";

interface Props {
  items: LanguageItem[];
  onChange: (items: LanguageItem[]) => void;
  errors?: Record<string, Partial<Record<keyof LanguageItem, string>>>;
}

const levels = [
  "builder.level.beginner",
  "builder.level.intermediate",
  "builder.level.advanced",
  "builder.level.native",
];

export function LanguagesForm({ items, onChange, errors = {} }: Props) {
  const { t } = useLanguage();

  function addItem() {
    const newItem: LanguageItem = {
      id: crypto.randomUUID(),
      name: "",
      level: "Intermediate",
    };
    onChange([...items, newItem]);
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof LanguageItem, value: string) {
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
            {t("builder.languages")}
          </h3>
          <Button variant="outline" size="sm" onClick={addItem} className="gap-1.5">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {t("builder.addLanguage")}
          </Button>
        </div>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            {t("builder.addLanguage")}
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-end gap-2 rounded-lg border border-border p-3"
              >
                <div className="flex-1">
                  <Input
                    label={t("builder.languageName")}
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    error={errors[item.id]?.name}
                  />
                </div>
                <div className="w-36">
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    {t("builder.languageLevel")}
                  </label>
                  <select
                    value={item.level}
                    onChange={(e) => updateItem(item.id, "level", e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {levels.map((key) => (
                      <option key={key} value={t(key)}>
                        {t(key)}
                      </option>
                    ))}
                  </select>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(item.id)}
                  className="mb-0.5 text-destructive"
                  aria-label={`Remove ${item.name || "language"}`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
