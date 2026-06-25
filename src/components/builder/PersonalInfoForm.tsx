"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import type { PersonalInfo } from "@/types";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/providers/LanguageProvider";

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
  errors?: Partial<Record<keyof PersonalInfo, string>>;
}

export function PersonalInfoForm({ data, onChange, errors = {} }: Props) {
  const { t } = useLanguage();
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoPreview, setPhotoPreview] = useState(data.photo);

  function update(field: keyof PersonalInfo, value: string) {
    onChange({ ...data, [field]: value });
  }

  function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPhotoPreview(result);
      onChange({ ...data, photo: result });
    };
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    setPhotoPreview("");
    onChange({ ...data, photo: "" });
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {t("builder.personalInfo")}
        </h3>

        <div className="mb-5 flex items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-border bg-muted">
            {photoPreview ? (
              <img src={photoPreview} alt="" className="h-full w-full object-cover" />
            ) : (
              <svg className="h-6 w-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <svg className="mr-1.5 h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              {photoPreview ? t("builder.photo.change") : t("builder.photo.upload")}
            </Button>
            {photoPreview && (
              <Button variant="ghost" size="sm" onClick={removePhoto} className="text-destructive">
                {t("builder.photo.remove")}
              </Button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label={t("builder.fullName")}
            value={data.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            error={errors.fullName}
          />
          <Input
            label={t("builder.jobTitle")}
            value={data.jobTitle}
            onChange={(e) => update("jobTitle", e.target.value)}
            error={errors.jobTitle}
          />
          <Input
            label={t("auth.email")}
            type="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            error={errors.email}
          />
          <Input
            label={t("builder.phone")}
            type="tel"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            error={errors.phone}
          />
          <Input
            label={t("builder.location")}
            value={data.location}
            onChange={(e) => update("location", e.target.value)}
          />
          <Input
            label={t("builder.website")}
            value={data.website}
            onChange={(e) => update("website", e.target.value)}
          />
          <Input
            label={t("builder.linkedin")}
            value={data.linkedin}
            onChange={(e) => update("linkedin", e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
