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

export function ElegantTemplate({ cv }: { cv: CV }) {
  const { personalInfo: p, primaryColor: color } = cv;

  return (
    <div className="flex h-full flex-col bg-white text-gray-900">
      <div className="border-b-2 px-10 pb-8 pt-10" style={{ borderColor: color }}>
        <div className="flex items-start gap-6">
          {p.photo && (
            <img
              src={p.photo}
              alt={p.fullName || "Profile"}
              className="h-20 w-20 shrink-0 rounded-full border-[3px] object-cover shadow-sm"
              style={{ borderColor: color }}
            />
          )}
          <div className="flex-1 pt-1">
            <h1 className="text-3xl font-light tracking-tight" style={{ color }}>
              {p.fullName || "Your Name"}
            </h1>
            <p className="mt-1 text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
              {p.jobTitle || "Job Title"}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-gray-400">
              {p.email && <span>{p.email}</span>}
              {p.phone && <span>{p.phone}</span>}
              {p.location && <span>{p.location}</span>}
              {p.website && <span>{p.website}</span>}
              {p.linkedin && <span>{p.linkedin}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-7 px-10 py-8 text-sm">
        {cv.professionalSummary && (
          <div className="text-center">
            <div className="mx-auto mb-4 h-px w-12" style={{ backgroundColor: color }} />
            <p className="text-[13px] italic leading-relaxed text-gray-500">
              {cv.professionalSummary}
            </p>
          </div>
        )}

        {cv.experience.length > 0 && (
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-100" />
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                Experience
              </h2>
              <div className="h-px flex-1 bg-gray-100" />
            </div>
            <div className="space-y-5">
              {cv.experience.map((exp, i) => (
                <div key={exp.id}>
                  {i > 0 && <div className="mb-5 border-t border-gray-50" />}
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-gray-900">
                      {exp.position}
                    </span>
                    <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.1em] text-gray-400">
                      {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] font-medium text-gray-500">
                    {exp.company}
                  </p>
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
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-100" />
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                Education
              </h2>
              <div className="h-px flex-1 bg-gray-100" />
            </div>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-gray-900">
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
                    <p className="mt-0.5 text-[11px] text-gray-400">&ndash; GPA: {edu.gpa} &ndash;</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {(cv.skills.length > 0 || cv.languages.length > 0) && (
          <div className="flex gap-16 pt-1">
            {cv.skills.length > 0 && (
              <div className="flex-1">
                <div className="mb-4 flex items-center gap-4">
                  <div className="h-px flex-1 bg-gray-100" />
                  <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                    Skills
                  </h2>
                  <div className="h-px flex-1 bg-gray-100" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {cv.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="rounded-full px-3 py-1 text-[11px] font-medium"
                      style={{ backgroundColor: `${color}15`, color }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {cv.languages.length > 0 && (
              <div className="flex-1">
                <div className="mb-4 flex items-center gap-4">
                  <div className="h-px flex-1 bg-gray-100" />
                  <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                    Languages
                  </h2>
                  <div className="h-px flex-1 bg-gray-100" />
                </div>
                <div className="space-y-1.5">
                  {cv.languages.map((lang) => (
                    <div key={lang.id} className="flex justify-between text-[12px]">
                      <span className="text-gray-600">{lang.name}</span>
                      <span className="text-gray-400">{lang.level}</span>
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
