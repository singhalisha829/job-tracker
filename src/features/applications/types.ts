export const STATUSES = ["saved","applied","interviewing","offer","rejected"] as const;
//as const makes STATUSES a read-only tuple of those exact strings, rather than a plain string[]

export type Status = (typeof STATUSES)[number];
//type Status = "saved" | "applied" | "interviewing" | "offer" | "rejected";

export type Application = {
  id: string;
  company: string;
  role: string;
  status: Status;
  location: string;
  salary: number | null; // annual, USD; null when not disclosed
  appliedAt: string | null; // YYYY-MM-DD; null while only saved
};
