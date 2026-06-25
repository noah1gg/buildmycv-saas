import type { CV } from "@/types";

const STORAGE_KEY = "buildmycv_cvs";

export function getCVs(): CV[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as CV[];
  } catch {
    return [];
  }
}

export function getCV(id: string): CV | null {
  const cvs = getCVs();
  return cvs.find((cv) => cv.id === id) ?? null;
}

export function saveCVs(cvs: CV[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cvs));
}

function createDefaultCV(title: string): CV {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title,
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      jobTitle: "",
      website: "",
      linkedin: "",
      photo: "",
    },
    professionalSummary: "",
    experience: [],
    education: [],
    skills: [],
    languages: [],
    template: "classic",
    font: "Inter",
    primaryColor: "#2563eb",
    createdAt: now,
    updatedAt: now,
  };
}

export function createCV(title: string): CV {
  const cvs = getCVs();
  const cv = createDefaultCV(title);
  cvs.push(cv);
  saveCVs(cvs);
  return cv;
}

export function updateCV(id: string, data: Partial<CV>): CV | null {
  const cvs = getCVs();
  const index = cvs.findIndex((cv) => cv.id === id);
  if (index === -1) return null;
  cvs[index] = { ...cvs[index], ...data, updatedAt: new Date().toISOString() };
  saveCVs(cvs);
  return cvs[index];
}

export function renameCV(id: string, title: string): CV | null {
  return updateCV(id, { title });
}

export function deleteCV(id: string): boolean {
  const cvs = getCVs();
  const filtered = cvs.filter((cv) => cv.id !== id);
  if (filtered.length === cvs.length) return false;
  saveCVs(filtered);
  return true;
}
