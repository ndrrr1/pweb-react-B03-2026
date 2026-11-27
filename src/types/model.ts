export type Status =
  | "WISHLIST"
  | "APPLIED"
  | "SCREENING"
  | "INTERVIEW"
  | "OFFER"
  | "REJECTED"
  | "GHOSTED";
export type Mode = "Remote" | "Hybrid" | "Onsite";
export interface Job {
  id: number;
  title: string;
  company_name: string;
  category: string;
  candidate_required_location: string;
  salary: string;
  tags: string[];
}
export interface Application {
  id: string;
  company: string;
  role: string;
  workMode: Mode;
  status: Status;
  requiredSkills: string[];
  cvVersion: string;
  appliedDate: string;
  interviewDateTime: string;
  salaryOffer: number;
  lastUpdatedAt: string;
  checklist: { id: string; text: string; done: boolean }[];
  activityLogs: { id: string; timestamp: string; message: string }[];
}
export const names: Record<Status, string> = {
  WISHLIST: "Wishlist",
  APPLIED: "Sudah melamar",
  SCREENING: "Seleksi CV",
  INTERVIEW: "Interview",
  OFFER: "Dapat offer",
  REJECTED: "Ditolak",
  GHOSTED: "Tidak ada kabar",
};
export const transitions: Record<Status, Status[]> = {
  WISHLIST: ["APPLIED"],
  APPLIED: ["SCREENING", "REJECTED", "GHOSTED"],
  SCREENING: ["INTERVIEW", "REJECTED", "GHOSTED"],
  INTERVIEW: ["OFFER", "REJECTED", "GHOSTED"],
  GHOSTED: ["SCREENING"],
  OFFER: [],
  REJECTED: [],
};
export const modes: Mode[] = ["Remote", "Hybrid", "Onsite"];
export const norm = (s: string) => s.trim().toLowerCase();
export const uid = () => crypto.randomUUID();
export const log = (message: string) => ({
  id: uid(),
  timestamp: new Date().toISOString(),
  message,
});
export const blank = (): Application => ({
  id: uid(),
  company: "",
  role: "",
  workMode: "Hybrid",
  status: "WISHLIST",
  requiredSkills: [],
  cvVersion: "",
  appliedDate: "",
  interviewDateTime: "",
  salaryOffer: 0,
  lastUpdatedAt: new Date().toISOString(),
  checklist: [],
  activityLogs: [],
});
