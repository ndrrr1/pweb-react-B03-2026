import { useState } from "react";
import { type Application } from "../types/model";
import { match, ghost, rupiah } from "../utils/rules";
export default function Stats({
  apps,
  skills,
}: {
  apps: Application[];
  skills: string[];
}) {
  const offers = apps.filter((a) => a.status === "OFFER"),
    [left, one] = useState(""),
    [right, two] = useState("");
  const a = offers.find((o) => o.id === left) || offers[0],
    b =
      offers.find((o) => o.id === right && o.id !== a?.id) ||
      offers.find((o) => o.id !== a?.id);
  const sent = apps.filter((a) => a.status !== "WISHLIST"),
    pct = (n: number) =>
      sent.length ? Math.round((n / sent.length) * 100) + "%" : "0%";
  const values = [
    ["Total lamaran", apps.length],
    [
      "Response rate",
      pct(
        sent.filter((a) =>
          ["SCREENING", "INTERVIEW", "OFFER", "REJECTED"].includes(a.status),
        ).length,
      ),
    ],
    ["Interview rate", pct(sent.filter((a) => !!a.interviewDateTime).length)],
    ["Rawan ghosting", apps.filter(ghost).length],
    ["Total offer", offers.length],
  ];
  const metrics = (v: Application) => {
    const money =
        (v.salaryOffer / Math.max(a.salaryOffer, b?.salaryOffer || 0)) * 50,
      mode = { Hybrid: 75, Remote: 100, Onsite: 50 }[v.workMode] * 0.25,
      skill = match(v.requiredSkills, skills).score * 0.25;
    return { money, mode, skill, sum: money + mode + skill };
  };
  return (
    <>
      <header>
        <h1>Statistik & offer</h1>
        <p>Ringkasan dari lamaran yang sudah kamu catat.</p>
      </header>
      <div className="metrics">
        {values.map(([k, v]) => (
          <div className="card" key={k}>
            <small>{k}</small>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <h2>Bandingkan dua tawaran</h2>
      {!a || !b ? (
        <div className="card">
          <h3>{offers.length} dari 2 tawaran tersedia</h3>
          <p>
            Setelah menerima tawaran, buka detail lamaran dan ubah statusnya ke
            Dapat offer. Catat gaji serta mode kerja untuk membandingkannya di
            sini.
          </p>
        </div>
      ) : (
        <>
          <p>
            Gaji tertinggi di antara kedua tawaran mendapat 50 poin. Mode kerja
            dan kecocokan skill masing-masing menyumbang hingga 25 poin.
          </p>
          <div className="duo">
            {[a, b].map((o, i) => {
              const m = metrics(o),
                rival = metrics(i ? a : b);
              return (
                <article className="card" key={i}>
                  <label>
                    Tawaran {i ? "B" : "A"}
                    <select
                      value={o.id}
                      onChange={(e) => {
                        if (i) two(e.target.value);
                        else one(e.target.value);
                      }}
                    >
                      {offers
                        .filter((v) => !i || v.id !== a.id)
                        .map((v) => (
                          <option value={v.id} key={v.id}>
                            {v.company} · {v.role}
                          </option>
                        ))}
                    </select>
                  </label>
                  <h2>{o.company}</h2>
                  <p>{o.role}</p>
                  <dl>
                    <dt>Gaji per bulan</dt>
                    <dd>
                      {rupiah(o.salaryOffer)} · {m.money.toFixed(1)}/50
                    </dd>
                    <dt>Mode kerja</dt>
                    <dd>
                      {o.workMode} · {m.mode.toFixed(1)}/25
                    </dd>
                    <dt>Skill cocok</dt>
                    <dd>
                      {match(o.requiredSkills, skills).score}% ·{" "}
                      {m.skill.toFixed(1)}/25
                    </dd>
                  </dl>
                  <strong className="score">{m.sum.toFixed(1)} / 100</strong>
                  {m.sum >= rival.sum && (
                    <span className="tag good">
                      {m.sum === rival.sum
                        ? "Skor setara"
                        : "Rekomendasi terbaik"}
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
