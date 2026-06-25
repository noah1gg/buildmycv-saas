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

export function CreativeTemplate({ cv }: { cv: CV }) {
  const { personalInfo: p, primaryColor: color } = cv;

  return (
    <div className="flex h-full flex-col bg-white text-gray-900">
      <div className="flex flex-col sm:flex-row sm:flex-1">
        <div className="px-8 pt-10 pb-8 sm:w-56 sm:shrink-0" style={{ backgroundColor: color }}>
          <div className="text-center sm:text-left">
            {p.photo && (
              <img
                src={p.photo}
                alt={p.fullName || "Profile"}
                className="mx-auto mb-5 h-24 w-24 rounded-2xl border-[3px] border-white/30 object-cover shadow-lg sm:mx-0"
              />
            )}
            <h1 className="text-2xl font-bold text-white leading-tight">
              {p.fullName || "Your Name"}
            </h1>
            <p className="mt-1 text-sm font-light text-white/70">
              {p.jobTitle || "Job Title"}
            </p>
          </div>

          <div className="mt-8 space-y-2.5 text-[11px] text-white/60">
            {p.email && <p className="flex items-center gap-2 break-all"><svg className="h-3.5 w-3.5 shrink-0 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>{p.email}</p>}
            {p.phone && <p className="flex items-center gap-2"><svg className="h-3.5 w-3.5 shrink-0 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>{p.phone}</p>}
            {p.location && <p className="flex items-center gap-2"><svg className="h-3.5 w-3.5 shrink-0 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>{p.location}</p>}
            {p.website && <p className="flex items-center gap-2 break-all"><svg className="h-3.5 w-3.5 shrink-0 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>{p.website}</p>}
            {p.linkedin && <p className="flex items-center gap-2 break-all"><svg className="h-3.5 w-3.5 shrink-0 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.44a4.5 4.5 0 00-7.242-1.244l-4.5 4.5a4.5 4.5 0 006.364 6.364l1.757-1.757" /></svg>{p.linkedin}</p>}
          </div>

          {cv.skills.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
                Skills
              </h2>
              <div className="space-y-3">
                {cv.skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="mb-1.5 flex justify-between text-[11px]">
                      <span className="font-medium text-white/80">{skill.name}</span>
                      <span className="text-white/40">{skill.level}/5</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/15">
                      <div
                        className="h-1.5 rounded-full bg-white/50"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cv.languages.length > 0 && (
            <div className="mt-7">
              <h2 className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
                Languages
              </h2>
              <div className="space-y-2">
                {cv.languages.map((lang) => (
                  <div key={lang.id} className="flex items-center justify-between text-[11px]">
                    <span className="text-white/80">{lang.name}</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/50">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-7 px-8 py-10 text-sm">
          {cv.professionalSummary && (
            <div>
              <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color }}>
                About
              </h2>
              <p className="text-[13px] leading-relaxed text-gray-500">
                {cv.professionalSummary}
              </p>
            </div>
          )}

          {cv.experience.length > 0 && (
            <div>
              <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color }}>
                Experience
              </h2>
              <div className="space-y-6">
                {cv.experience.map((exp, i) => (
                  <div key={exp.id}>
                    {i > 0 && <div className="mb-6 border-t border-gray-100" />}
                    <div className="flex items-baseline justify-between">
                      <span className="font-bold text-gray-900">
                        {exp.position}
                      </span>
                      <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em]" style={{ color }}>
                        {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-gray-500">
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
              <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color }}>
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
                      <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em]" style={{ color }}>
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
        </div>
      </div>
    </div>
  );
}
