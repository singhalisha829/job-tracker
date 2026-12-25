export const STATUSES = ["saved","applied","interviewing","offer","rejected"] as const;
//as const makes STATUSES a read-only tuple of those exact strings, rather than a plain string[]

export type Status = (typeof STATUSES)[number];
//type Status = "saved" | "applied" | "interviewing" | "offer" | "rejected";

export const STATUS_STYLES: Record<Status, string> = {
  saved: 'bg-gray-100 text-gray-700',
  applied: 'bg-blue-100 text-blue-800',
  interviewing: 'bg-amber-100 text-amber-800',
  offer: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

export type Application = {
  id: string;
  company: string;
  role: string;
  status: Status;
  location: string;
  salary: number | null; // annual, USD; null when not disclosed
  appliedAt: string | null; // YYYY-MM-DD; null while only saved
};
