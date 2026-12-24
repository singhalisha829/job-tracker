import type { Application } from "./types";

// Fictional data. Includes edge cases for layout testing:
// missing salaries, a very long company name and a long role title.
export const mockApplications: Application[] = [
  { id: "1", company: "Northwind Labs", role: "Frontend Engineer", status: "applied", location: "Remote", salary: 125000, appliedAt: "2026-12-14" },
  { id: "2", company: "Bluepeak Analytics", role: "Full Stack Developer", status: "interviewing", location: "Bengaluru", salary: 138000, appliedAt: "2026-11-28" },
  { id: "3", company: "Fernway", role: "React Developer", status: "saved", location: "Remote", salary: 110000, appliedAt: null },
  { id: "4", company: "Quartz & Co", role: "UI Engineer", status: "rejected", location: "Delhi", salary: 130000, appliedAt: "2026-10-19" },
  { id: "5", company: "Lumen Harbor", role: "Software Engineer II", status: "offer", location: "Hyderabad", salary: 152000, appliedAt: "2026-10-30" },
  { id: "6", company: "The Extraordinarily Comprehensive International Consortium for Advanced Cloud Infrastructure and Digital Transformation Solutions, Incorporated", role: "Frontend Engineer", status: "applied", location: "Bengaluru", salary: 118000, appliedAt: "2026-12-02" },
  { id: "7", company: "Pinecrest Health", role: "Web Developer", status: "applied", location: "Delhi", salary: null, appliedAt: "2026-12-09" },
  { id: "8", company: "Orbital Kitchen", role: "Senior Frontend Engineer, Design Systems and Developer Experience Platform", status: "interviewing", location: "Bengaluru (Hybrid)", salary: 175000, appliedAt: "2026-11-11" },
  { id: "9", company: "Kestrel", role: "JavaScript Engineer", status: "saved", location: "Hyderabad", salary: null, appliedAt: null },
  { id: "10", company: "Mosaic Freight", role: "Full Stack Engineer", status: "rejected", location: "Remote", salary: null, appliedAt: "2026-11-03" },
  { id: "11", company: "Sablewood Studios", role: "Product Engineer", status: "applied", location: "Delhi", salary: 121000, appliedAt: "2026-12-18" },
  { id: "12", company: "Ironleaf Security", role: "Frontend Developer", status: "interviewing", location: "Hyderabad", salary: 142000, appliedAt: "2026-12-04" },
  { id: "13", company: "Cobalt Finch", role: "Software Engineer", status: "offer", location: "Remote", salary: 135000, appliedAt: "2026-11-06" },
  { id: "14", company: "Marigold Systems", role: "Next.js Developer", status: "saved", location: "Bengaluru", salary: 115000, appliedAt: null },
];
