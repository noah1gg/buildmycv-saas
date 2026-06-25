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

export function ClassicTemplate({ cv }: { cv: CV }) {
  const { personalInfo: p, primaryColor: color } = cv;

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white text-gray-900">
      <div
        className="px-8 pb-5 pt-8 text-white"
        style={{ backgroundColor: color }}
      >
        <div className="flex items-start gap-4">
          {p.photo && (
            <img
              src={p.photo}
              alt={p.fullName || "Profile"}
              className="h-14 w-14 shrink-0 rounded-full border-2 border-white/50 object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-2xl font-bold tracking-tight">
              {p.fullName || "Your Name"}
            </h1>
            <p className="mt-1 text-sm font-medium text-white/80">
              {p.jobTitle || "Job Title"}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/70">
              {p.email && <span className="flex items-center gap-1"><svg className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg><span className="truncate">{p.email}</span></span>}
              {p.phone && <span className="flex items-center gap-1 whitespace-nowrap"><svg className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>{p.phone}</span>}
              {p.location && <span className="flex items-center gap-1 whitespace-nowrap"><svg className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>{p.location}</span>}
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/60">
          {p.website && <span className="truncate">{p.website}</span>}
          {p.linkedin && <span className="truncate">{p.linkedin}</span>}
        </div>
      </div>

      <div className="flex-1 space-y-5 px-8 py-5 text-sm">
        {cv.professionalSummary && (
          <div>
            <h2
              className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.15em]"
              style={{ color }}
            >
              Professional Summary
            </h2>
            <p className="text-[13px] leading-relaxed text-gray-600">
              {cv.professionalSummary}
            </p>
          </div>
        )}

        {cv.experience.length > 0 && (
          <div>
            <h2
              className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.15em]"
              style={{ color }}
            >
              Experience
            </h2>
            <div className="space-y-5">
              {cv.experience.map((exp, i) => (
                <div key={exp.id}>
                  {i > 0 && <div className="mb-5 border-t border-gray-100" />}
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-bold text-gray-900">{exp.position}</span>
                      <span className="ml-2 text-[13px] font-medium text-gray-500">
                        {exp.company}
                      </span>
                    </div>
                    <span className="whitespace-nowrap text-[11px] font-medium text-gray-400">
                      {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="mt-2 text-[13px] leading-relaxed text-gray-600">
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
            <h2
              className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.15em]"
              style={{ color }}
            >
              Education
            </h2>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-bold text-gray-900">
                        {edu.degree}
                        {edu.field ? <span className="font-normal text-gray-600"> in {edu.field}</span> : ""}
                      </span>
                      <span className="ml-2 text-[13px] text-gray-500">
                        {edu.institution}
                      </span>
                    </div>
                    <span className="whitespace-nowrap text-[11px] text-gray-400">
                      {formatPeriod(edu.startDate, edu.endDate, false)}
                    </span>
                  </div>
                  {edu.gpa ? (
                    <p className="mt-1 text-[12px] text-gray-400">GPA: {edu.gpa}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {(cv.skills.length > 0 || cv.languages.length > 0) && (
          <div className="flex gap-8 pt-1">
            {cv.skills.length > 0 && (
              <div className="flex-1">
                <h2
                  className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
                  style={{ color }}
                >
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {cv.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="rounded-md border px-2.5 py-1 text-[11px] font-medium"
                      style={{ borderColor: color, color }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {cv.languages.length > 0 && (
              <div className="flex-1">
                <h2
                  className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
                  style={{ color }}
                >
                  Languages
                </h2>
                <div className="space-y-1.5">
                  {cv.languages.map((lang) => (
                    <div key={lang.id} className="flex justify-between text-[13px]">
                      <span className="font-medium text-gray-700">{lang.name}</span>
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
