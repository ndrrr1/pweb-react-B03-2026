import { norm, type Application } from "../types/model";
export function match(required: string[], skills: string[]) {
  const known = new Set(skills.map(norm));
  const hits = required.filter((s) => known.has(norm(s)));
  return {
    hits,
    missing: required.filter((s) => !known.has(norm(s))),
    score: required.length
      ? Math.round((hits.length / required.length) * 100)
      : 0,
  };
}
export function ghost(a: Application) {
  return (
    ["APPLIED", "SCREENING"].includes(a.status) &&
    Date.now() - Date.parse(a.lastUpdatedAt) > 14 * 86400000
  );
}
export function conflicts(all: Application[]) {
  const interviews = all.filter(
    (a) => a.status === "INTERVIEW" && a.interviewDateTime,
  );
  return interviews.flatMap((a, i) =>
    interviews
      .slice(i + 1)
      .filter(
        (b) =>
          Math.abs(
            Date.parse(a.interviewDateTime) - Date.parse(b.interviewDateTime),
          ) < 3600000,
      )
      .map((b) => [a, b] as const),
  );
}
export const rupiah = (n: number) =>
  "Rp" + new Intl.NumberFormat("id-ID").format(n);
export const date = (s: string) =>
  s
    ? new Date(s).toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";
