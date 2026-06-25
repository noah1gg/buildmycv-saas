/* eslint-disable @next/next/no-img-element */
import type { CV } from "@/types";

function formatDate(date: string) {
  if (!date) return "";
  const [y, m] = date.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(m, 10) - 1]} ${y}`;
}

function formatPeriod(start: string, end: string, current: boolean) {
  if (!start) return "";
  return `${formatDate(start)} – ${current ? "Present" : formatDate(end)}`;
}

export function MinimalTemplate({ cv }: { cv: CV }) {
  const { personalInfo: p, primaryColor: color } = cv;

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white text-gray-900">
      <div className="px-8 pb-5 pt-8 text-center">
        {p.photo && (
          <img
            src={p.photo}
            alt={p.fullName || "Profile"}
            className="mx-auto mb-4 h-14 w-14 rounded-full border-2 object-cover"
            style={{ borderColor: color }}
          />
        )}
        <h1 className="text-2xl font-extralight tracking-tight text-gray-900">
          {p.fullName || "Your Name"}
        </h1>
        <p
          className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.25em]"
          style={{ color }}
        >
          {p.jobTitle || "Job Title"}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] text-gray-400">
          {p.email && <span className="break-all">{p.email}</span>}
          {p.phone && <span className="whitespace-nowrap">{p.phone}</span>}
          {p.location && <span className="whitespace-nowrap">{p.location}</span>}
          {p.website && <span className="break-all">{p.website}</span>}
          {p.linkedin && <span className="break-all">{p.linkedin}</span>}
        </div>
      </div>

      <div className="mx-8 border-t border-gray-100" />

      <div className="space-y-6 px-8 py-5 text-sm">
        {cv.professionalSummary && (
          <div>
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
              Summary
            </h2>
            <p className="text-[13px] leading-relaxed text-gray-500">
              {cv.professionalSummary}
            </p>
          </div>
        )}

        {cv.experience.length > 0 && (
          <div>
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
              Experience
            </h2>
            <div className="space-y-6">
              {cv.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium text-gray-900">
                      {exp.position}
                    </span>
                    <span className="whitespace-nowrap text-[11px] text-gray-400">
                      {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-gray-500">{exp.company}</p>
                  {exp.description && (
                    <p className="mt-2 text-[13px] leading-relaxed text-gray-500">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {cv.education.length > 0 && (
          <div>
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
              Education
            </h2>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium text-gray-900">
                      {edu.degree}
                      {edu.field ? <span className="font-normal text-gray-500"> in {edu.field}</span> : ""}
                    </span>
                    <span className="whitespace-nowrap text-[11px] text-gray-400">
                      {formatPeriod(edu.startDate, edu.endDate, false)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-gray-500">
                    {edu.institution}
                  </p>
                  {edu.gpa ? (
                    <p className="mt-0.5 text-[11px] text-gray-400">GPA: {edu.gpa}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {(cv.skills.length > 0 || cv.languages.length > 0) && (
          <div className="flex flex-col gap-8 pt-1 sm:flex-row sm:gap-16">
            {cv.skills.length > 0 && (
              <div className="flex-1">
                <h2 className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {cv.skills.map((skill) => (
                    <span key={skill.id} className="text-[12px] text-gray-600">
                      {skill.name}
                      <span className="ml-1.5 text-gray-300">{skill.level}/5</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {cv.languages.length > 0 && (
              <div className="flex-1">
                <h2 className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                  Languages
                </h2>
                <div className="space-y-1.5">
                  {cv.languages.map((lang) => (
                    <div key={lang.id} className="text-[12px] text-gray-600">
                      {lang.name}
                      <span className="ml-1.5 text-gray-400">({lang.level})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
