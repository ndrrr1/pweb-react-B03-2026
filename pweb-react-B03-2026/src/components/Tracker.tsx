import { useState } from "react";
import { names, norm, type Application, type Status } from "../types/model";
import { match, ghost, date } from "../utils/rules";
export default function Tracker({
  apps,
  skills,
  open,
  manual,
  browse,
}: {
  apps: Application[];
  skills: string[];
  open: (id: string) => void;
  manual: () => void;
  browse: () => void;
}) {
  const [query, find] = useState(""),
    [status, filter] = useState(""),
    [only, toggle] = useState(false),
    [sort, order] = useState("new");
  const list = apps
    .filter(
      (a) =>
        norm(a.company + " " + a.role).includes(norm(query)) &&
        (!status || status === a.status) &&
        (!only || ghost(a)),
    )
    .sort((a, b) =>
      sort === "offer"
        ? b.salaryOffer - a.salaryOffer
        : sort === "time"
          ? (a.status === "INTERVIEW"
              ? Date.parse(a.interviewDateTime)
              : Infinity) -
            (b.status === "INTERVIEW"
              ? Date.parse(b.interviewDateTime)
              : Infinity)
          : Date.parse(b.lastUpdatedAt) - Date.parse(a.lastUpdatedAt),
    );
  return (
    <>
      <header className="split">
        <div>
          <h1>Lamaran saya</h1>
          <p>Wishlist berisi posisi yang belum kamu lamar.</p>
        </div>
        <button onClick={manual}>+ Catat lamaran</button>
      </header>
      <div className="tools">
        <label>
          Cari lamaran
          <input
            value={query}
            onChange={(e) => find(e.target.value)}
            placeholder="Posisi atau perusahaan"
          />
        </label>
        <label>
          Status
          <select
            aria-label="Status"
            value={status}
            onChange={(e) => filter(e.target.value)}
          >
            <option value="">Semua status</option>
            {Object.entries(names).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Urutkan
          <select
            aria-label="Urutkan"
            value={sort}
            onChange={(e) => order(e.target.value)}
          >
            <option value="new">Terbaru</option>
            <option value="time">Interview terdekat</option>
            <option value="offer">Offer tertinggi</option>
          </select>
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => toggle(e.target.checked)}
          />
          Hanya rawan ghosting
        </label>
      </div>
      <div className="card">
        <h2>{list.length} lamaran</h2>
        {list.map((a) => (
          <div key={a.id} className="appRow">
            <div>
              <small>{a.company}</small>
              <h3>{a.role}</h3>
              <p>
                {match(a.requiredSkills, skills).score}% cocok · Checklist{" "}
                {a.checklist.filter((c) => c.done).length}/{a.checklist.length}{" "}
                · CV: {a.cvVersion || "belum dikirim"}
              </p>
              {a.status === "INTERVIEW" && (
                <small>{date(a.interviewDateTime)}</small>
              )}
            </div>
            <div className="actions">
              <span className="tag">{names[a.status as Status]}</span>
              {ghost(a) && <span className="tag warn">Rawan ghosting</span>}
              <button className="alt" onClick={() => open(a.id)}>
                Buka detail
              </button>
            </div>
          </div>
        ))}
        {!list.length && (
          <>
            <p>
              {apps.length
                ? "Tidak ada lamaran sesuai filter."
                : "Belum ada lamaran. Simpan lowongan dari katalog atau catat posisi yang kamu temukan sendiri."}
            </p>
            {!apps.length && <button onClick={browse}>Cari lowongan</button>}
          </>
        )}
      </div>
    </>
  );
}
