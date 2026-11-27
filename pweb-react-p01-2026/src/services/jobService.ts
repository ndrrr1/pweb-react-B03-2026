import offline from "../../public/magang-fallback.json";
import type { Job } from "../types/model";
export async function loadJobs(
  live: boolean,
  signal: AbortSignal,
): Promise<Job[]> {
  if (!live && location.protocol === "file:") return offline.jobs;
  const url = live
    ? "https://remotive.com/api/remote-jobs?category=software-dev&limit=30"
    : "./magang-fallback.json";
  let r: Response;
  try {
    r = await fetch(url, { signal });
  } catch (error) {
    if (!live && !signal.aborted) return offline.jobs;
    throw error;
  }
  if (!r.ok) {
    if (!live) return offline.jobs;
    throw Error("Data lowongan belum bisa dimuat.");
  }
  const data: unknown = await r.json();
  if (
    !data ||
    typeof data !== "object" ||
    !("jobs" in data) ||
    !Array.isArray(data.jobs)
  )
    throw Error("Format data tidak dikenali.");
  return data.jobs.filter(
    (j: unknown): j is Job =>
      !!j &&
      typeof j === "object" &&
      "title" in j &&
      typeof j.title === "string" &&
      "company_name" in j &&
      typeof j.company_name === "string" &&
      "tags" in j &&
      Array.isArray(j.tags) &&
      j.tags.every((t: unknown) => typeof t === "string"),
  );
}
