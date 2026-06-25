"use client";

import type { ReactElement } from "react";
import type { CV, Template } from "@/types";
import { ClassicTemplate } from "@/components/templates/ClassicTemplate";
import { ModernTemplate } from "@/components/templates/ModernTemplate";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { ElegantTemplate } from "@/components/templates/ElegantTemplate";
import { CreativeTemplate } from "@/components/templates/CreativeTemplate";

const templates: Record<Template, (props: { cv: CV }) => ReactElement> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  elegant: ElegantTemplate,
  creative: CreativeTemplate,
};

interface Props {
  cv: CV;
}

export function CvPreview({ cv }: Props) {
  const Template = templates[cv.template];

  return (
    <div
      className="cv-preview mx-auto w-full max-w-[210mm] overflow-hidden rounded-sm bg-white shadow-xl ring-1 ring-black/5"
      style={{
        fontFamily: cv.font ? `${cv.font}, sans-serif` : undefined,
        aspectRatio: "210 / 297",
      }}
    >
      <Template cv={cv} />
    </div>
  );
}
