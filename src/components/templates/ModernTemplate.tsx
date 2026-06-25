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

export function ModernTemplate({ cv }: { cv: CV }) {
  const { personalInfo: p, primaryColor: color } = cv;

  return (
    <div className="flex h-full flex-col bg-white text-gray-900">
      <div className="flex flex-col gap-4 px-10 pb-6 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {p.photo && (
            <img
              src={p.photo}
              alt={p.fullName || "Profile"}
              className="h-16 w-16 shrink-0 rounded-xl border-2 object-cover"
              style={{ borderColor: color }}
            />
          )}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {p.fullName || "Your Name"}
            </h1>
            <p className="mt-0.5 text-sm font-medium" style={{ color }}>
              {p.jobTitle || "Job Title"}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-0.5 text-[11px] text-gray-400 sm:items-end">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.website && <span>{p.website}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
        </div>
      </div>

      <div className="mx-10" style={{ height: 2, backgroundColor: color }} />

      <div className="flex flex-1 flex-col sm:flex-row">
        <div className="border-b border-gray-100 px-10 pb-6 pt-6 sm:w-56 sm:shrink-0 sm:border-b-0 sm:border-r sm:px-6 sm:py-7 sm:pr-8">
          {cv.skills.length > 0 && (
            <div className="mb-7">
              <h2 className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Skills
              </h2>
              <div className="space-y-3.5">
                {cv.skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="mb-1.5 flex justify-between text-[12px]">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-gray-300">{skill.level}/5</span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-gray-100">
                      <div
                        className="h-1 rounded-full"
                        style={{
                          width: `${(skill.level / 5) * 100}%`,
                          backgroundColor: color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cv.languages.length > 0 && (
            <div>
              <h2 className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Languages
              </h2>
              <div className="space-y-2">
                {cv.languages.map((lang) => (
                  <div key={lang.id} className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-gray-700">{lang.name}</span>
                    <span className="rounded bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-400">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-6 px-10 py-7 text-sm">
          {cv.professionalSummary && (
            <div>
              <h2 className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Professional Summary
              </h2>
              <p className="text-[13px] leading-relaxed text-gray-500">
                {cv.professionalSummary}
              </p>
            </div>
          )}

          {cv.experience.length > 0 && (
            <div>
              <h2 className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Experience
              </h2>
              <div className="space-y-5">
                {cv.experience.map((exp, i) => (
                  <div key={exp.id}>
                    {i > 0 && <div className="mb-5 border-t border-gray-50" />}
                    <div className="flex items-baseline justify-between">
                      <span className="font-semibold text-gray-900">
                        {exp.position}
                      </span>
                      <span className="whitespace-nowrap text-[11px] text-gray-400">
                        {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px]" style={{ color }}>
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
              <h2 className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Education
              </h2>
              <div className="space-y-4">
                {cv.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex items-baseline justify-between">
                      <span className="font-semibold text-gray-900">
                        {edu.degree}
                        {edu.field ? <span className="font-normal text-gray-500"> in {edu.field}</span> : ""}
                      </span>
                      <span className="whitespace-nowrap text-[11px] text-gray-400">
                        {formatPeriod(edu.startDate, edu.endDate, false)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-gray-500">
                      {edu.institution}
                    </p>
                    {edu.gpa ? (
                      <p className="mt-0.5 text-[12px] text-gray-400">GPA: {edu.gpa}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
