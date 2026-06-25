"use client";

import { use, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PersonalInfoForm } from "@/components/builder/PersonalInfoForm";
import { ProfessionalSummaryForm } from "@/components/builder/ProfessionalSummaryForm";
import { ExperienceForm } from "@/components/builder/ExperienceForm";
import { EducationForm } from "@/components/builder/EducationForm";
import { SkillsForm } from "@/components/builder/SkillsForm";
import { LanguagesForm } from "@/components/builder/LanguagesForm";
import { TemplateSwitcher } from "@/components/builder/TemplateSwitcher";
import { CvPreview } from "@/components/builder/CvPreview";
import { getCV, updateCV } from "@/lib/cv-storage";
import { exportPdf } from "@/lib/pdf-export";
import type { CV, PersonalInfo, ExperienceItem, EducationItem, SkillItem, LanguageItem } from "@/types";

const FONTS = ["Inter", "Arial", "Georgia", "Times New Roman", "Calibri"];
const COLORS = [
  { label: "Blue", value: "#2563eb" },
  { label: "Dark Blue", value: "#1e40af" },
  { label: "Green", value: "#16a34a" },
  { label: "Teal", value: "#0d9488" },
  { label: "Red", value: "#dc2626" },
  { label: "Purple", value: "#7c3aed" },
  { label: "Orange", value: "#ea580c" },
  { label: "Gray", value: "#475569" },
];

type SaveStatus = "saved" | "saving" | "unsaved";

type ValidationErrors = {
  personalInfo?: Partial<Record<keyof PersonalInfo, string>>;
  experience?: Record<string, Partial<Record<keyof ExperienceItem, string>>>;
  education?: Record<string, Partial<Record<keyof EducationItem, string>>>;
  skills?: Record<string, Partial<Record<keyof SkillItem, string>>>;
  languages?: Record<string, Partial<Record<keyof LanguageItem, string>>>;
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  return /^[\d\s\-+()]{0,20}$/.test(phone);
}

function validate(cv: CV, t: (key: string) => string): ValidationErrors {
  const errors: ValidationErrors = {};
  const pi: Partial<Record<keyof PersonalInfo, string>> = {};

  if (!cv.personalInfo.fullName.trim()) pi.fullName = t("validation.required");
  if (!cv.personalInfo.jobTitle.trim()) pi.jobTitle = t("validation.required");
  if (cv.personalInfo.email && !validateEmail(cv.personalInfo.email)) pi.email = t("validation.email");
  if (cv.personalInfo.phone && !validatePhone(cv.personalInfo.phone)) pi.phone = t("validation.phone");

  if (Object.keys(pi).length > 0) errors.personalInfo = pi;

  const expErrors: Record<string, Partial<Record<keyof ExperienceItem, string>>> = {};
  cv.experience.forEach((exp) => {
    const e: Partial<Record<keyof ExperienceItem, string>> = {};
    if (!exp.company.trim()) e.company = t("validation.required");
    if (!exp.position.trim()) e.position = t("validation.required");
    if (Object.keys(e).length > 0) expErrors[exp.id] = e;
  });
  if (Object.keys(expErrors).length > 0) errors.experience = expErrors;

  const eduErrors: Record<string, Partial<Record<keyof EducationItem, string>>> = {};
  cv.education.forEach((edu) => {
    const e: Partial<Record<keyof EducationItem, string>> = {};
    if (!edu.institution.trim()) e.institution = t("validation.required");
    if (!edu.degree.trim()) e.degree = t("validation.required");
    if (Object.keys(e).length > 0) eduErrors[edu.id] = e;
  });
  if (Object.keys(eduErrors).length > 0) errors.education = eduErrors;

  const skillErrors: Record<string, Partial<Record<keyof SkillItem, string>>> = {};
  cv.skills.forEach((skill) => {
    const e: Partial<Record<keyof SkillItem, string>> = {};
    if (!skill.name.trim()) e.name = t("validation.required");
    if (Object.keys(e).length > 0) skillErrors[skill.id] = e;
  });
  if (Object.keys(skillErrors).length > 0) errors.skills = skillErrors;

  const langErrors: Record<string, Partial<Record<keyof LanguageItem, string>>> = {};
  cv.languages.forEach((lang) => {
    const e: Partial<Record<keyof LanguageItem, string>> = {};
    if (!lang.name.trim()) e.name = t("validation.required");
    if (Object.keys(e).length > 0) langErrors[lang.id] = e;
  });
  if (Object.keys(langErrors).length > 0) errors.languages = langErrors;

  return errors;
}

export default function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { t } = useLanguage();
  const { id } = use(params);
  const [mounted, setMounted] = useState(false);
  const [cv, setCv] = useState<CV | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [downloading, setDownloading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
    const data = getCV(id);
    setCv(data ?? null);
  }, [id]);

  const persist = useCallback(
    (updated: CV) => {
      updateCV(updated.id, updated);
    },
    []
  );

  if (!mounted || !cv) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">{t("common.loading")}</p>
      </div>
    );
  }

  function updateField<K extends keyof CV>(field: K, value: CV[K]) {
    setSaveStatus("unsaved");
    const updated = { ...cv, [field]: value } as CV;
    setCv(updated);
    setValidationErrors({});

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSaveStatus("saving");
      persist(updated);
      setTimeout(() => setSaveStatus("saved"), 300);
    }, 800);
  }

  async function handleDownloadPdf() {
    if (!previewRef.current || !cv) return;

    const errs = validate(cv, t);
    setValidationErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setDownloading(true);
    try {
      await exportPdf(previewRef.current, `${cv.title.replace(/\s+/g, "_")}.pdf`);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              {t("builder.back")}
            </Link>
            <span className="h-4 w-px bg-border" />
            <h1 className="hidden text-base font-semibold sm:block">{cv.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="gap-1.5"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {downloading ? t("builder.downloading") : t("builder.downloadPdf")}
            </Button>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                saveStatus === "saved"
                  ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400"
                  : saveStatus === "saving"
                  ? "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {saveStatus !== "saved" && (
                <span className={`h-1.5 w-1.5 rounded-full ${
                  saveStatus === "saving" ? "bg-amber-500 animate-pulse" : "bg-muted-foreground"
                }`} />
              )}
              {saveStatus === "saved" && (
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
              {saveStatus === "saved" && t("builder.saveStatus.saved")}
              {saveStatus === "saving" && t("builder.saveStatus.saving")}
              {saveStatus === "unsaved" && t("builder.saveStatus.unsaved")}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row">
            <div className="w-full space-y-8 lg:w-1/2">
              <Card>
                <CardContent className="space-y-5 p-6">
                  <div>
                    <h2 className="mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {t("dashboard.cvTitle")}
                    </h2>
                    <Input
                      value={cv.title}
                      onChange={(e) => updateField("title", e.target.value)}
                      placeholder={t("dashboard.cvTitlePlaceholder")}
                    />
                  </div>

                  <div className="h-px bg-border" />

                  <div>
                    <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {t("builder.template")}
                    </h2>
                    <TemplateSwitcher
                      value={cv.template}
                      onChange={(v) => updateField("template", v)}
                    />
                  </div>

                  <div className="h-px bg-border" />

                  <div>
                    <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {t("builder.font")}
                    </h2>
                    <select
                      value={cv.font}
                      onChange={(e) => updateField("font", e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {FONTS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="h-px bg-border" />

                  <div>
                    <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {t("builder.primaryColor")}
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                      {COLORS.map((c) => (
                        <button
                          key={c.value}
                          onClick={() => updateField("primaryColor", c.value)}
                          className={`h-8 w-8 rounded-full border-2 transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            cv.primaryColor === c.value
                              ? "border-foreground scale-110 ring-2 ring-offset-2 ring-offset-background"
                              : "border-transparent"
                          }`}
                          style={{ backgroundColor: c.value }}
                          title={c.label}
                          aria-label={`${c.label} color`}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <PersonalInfoForm
                data={cv.personalInfo}
                onChange={(v) => updateField("personalInfo", v)}
                errors={validationErrors.personalInfo}
              />
              <ProfessionalSummaryForm
                value={cv.professionalSummary}
                onChange={(v) => updateField("professionalSummary", v)}
              />
              <ExperienceForm
                items={cv.experience}
                onChange={(v) => updateField("experience", v)}
                errors={validationErrors.experience}
              />
              <EducationForm
                items={cv.education}
                onChange={(v) => updateField("education", v)}
                errors={validationErrors.education}
              />
              <SkillsForm
                items={cv.skills}
                onChange={(v) => updateField("skills", v)}
                errors={validationErrors.skills}
              />
              <LanguagesForm
                items={cv.languages}
                onChange={(v) => updateField("languages", v)}
                errors={validationErrors.languages}
              />
            </div>

            <div className="w-full lg:sticky lg:top-24 lg:w-1/2 lg:self-start">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {t("builder.preview")}
                </h2>
                <span className="text-xs text-muted-foreground">
                  A4 &middot; {cv.font}
                </span>
              </div>
              <div className="flex items-start justify-center overflow-auto rounded-xl border border-border bg-gray-100/80 p-6 shadow-inner dark:bg-gray-900/50">
                <div ref={previewRef}>
                  <CvPreview cv={cv} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
