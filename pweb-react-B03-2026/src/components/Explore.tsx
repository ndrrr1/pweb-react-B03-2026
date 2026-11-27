import { useEffect, useState } from "react";
import { type Application, type Job, norm } from "../types/model";
import { match } from "../utils/rules";
import { useDebounce } from "../hooks/useDebounce";
import { loadJobs } from "../services/jobService";
interface Props {
  skills: string[];
  onSkills: (v: string[]) => void;
  apps: Application[];
  onSave: (j: Job) => void;
  openList: () => void;
}
export default function Explore({
  skills,
  onSkills,
  apps,
  onSave,
  openList,
}: Props) {
  const [entry, setEntry] = useState(""),
    [hint, setHint] = useState(""),
    [live, setLive] = useState(false),
    [jobs, setJobs] = useState<Job[]>([]),
    [status, state] = useState("loading"),
    [retry, refresh] = useState(0),
    [word, search] = useState(""),
    [cat, category] = useState(""),
    [sort, order] = useState("match");
  const [expanded, setExpanded] = useState(false);
  const query = useDebounce(word, 400);
  useEffect(() => {
    const ctl = new AbortController();
    state("loading");
    loadJobs(live, ctl.signal)
      .then((j) => {
        if (!ctl.signal.aborted) {
          setJobs(j);
          state("ready");
        }
      })
      .catch(() => {
        if (!ctl.signal.aborted) state("error");
      });
    return () => ctl.abort();
  }, [live, retry]);
  const list = jobs
    .filter(
      (j) =>
        (!cat || j.category === cat) &&
        norm(j.title + " " + j.company_name).includes(norm(query)),
    )
    .sort((a, b) =>
      sort === "match"
        ? match(b.tags, skills).score - match(a.tags, skills).score
        : a.title.localeCompare(b.title),
    );
  return (
    <>
      <header>
        <h1>Cari lowongan</h1>
        <p>
          Simpan yang menarik. Setelah mengirim CV, catat tanggalnya di Lamaran
          saya.
        </p>
      </header>
      <div className="columns">
        <aside className="card">
          <h2>Skill saya</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const s = entry.trim();
              if (!s || skills.some((t) => norm(t) === norm(s))) {
                setHint(s ? "Skill ini sudah ada." : "Isi nama skill dulu.");
                return;
              }
              onSkills([...skills, s]);
              setEntry("");
              setHint("");
            }}
          >
            <label>
              Tambah skill
              <input
                placeholder="Misalnya Docker"
                value={entry}
                onChange={(e) => setEntry(e.target.value)}
              />
            </label>
            <button className="alt">Tambah</button>
          </form>
          <p role="status">{hint}</p>
          <div className="chips">
            {skills.map((s) => (
              <button
                className="chip"
                key={s}
                aria-label={"Hapus skill " + s}
                onClick={() => onSkills(skills.filter((t) => t !== s))}
              >
                {s} ×
              </button>
            ))}
          </div>
          <hr />
          <label>
            Sumber lowongan
            <select
              aria-label="Sumber lowongan"
              value={live ? "live" : "local"}
              onChange={(e) => {
                category("");
                setLive(e.target.value === "live");
              }}
            >
              <option value="local">Data contoh lokal</option>
              <option value="live">Remotive API</option>
            </select>
          </label>
          <button className="link" onClick={() => refresh((v) => v + 1)}>
            Muat ulang
          </button>
        </aside>
        <section>
          <div className="tools">
            <label>
              Cari posisi atau perusahaan
              <input
                type="search"
                placeholder="Contoh: Frontend"
                value={word}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <label>
              Kategori
              <select
                aria-label="Kategori"
                value={cat}
                onChange={(e) => category(e.target.value)}
              >
                <option value="">Semua kategori</option>
                {[...new Set(jobs.map((j) => j.category))].map((c) => (
                  <option key={c}>{c}</option>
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
                <option value="match">Skill paling cocok</option>
                <option value="title">Posisi A–Z</option>
              </select>
            </label>
          </div>
          {status === "loading" ? (
            <p role="status">Memuat lowongan…</p>
          ) : status === "error" ? (
            <div className="card">
              <h2>Lowongan belum bisa dimuat</h2>
              <p>Periksa koneksi atau gunakan data contoh lokal.</p>
              <button onClick={() => refresh((v) => v + 1)}>
                Coba lagi
              </button>{" "}
              <button
                className="alt"
                onClick={() => {
                  setLive(false);
                  category("");
                }}
              >
                Pakai data lokal
              </button>
            </div>
          ) : (
            <>
              <small>{list.length} lowongan</small>
              {list.length === 0 && (
                <p className="card">
                  Tidak ada lowongan yang cocok. Ubah kata kunci atau kategori.
                </p>
              )}
              {(expanded ? list : list.slice(0, 2)).map((j) => {
                const m = match(j.tags, skills),
                  saved = apps.some(
                    (a) =>
                      norm(a.company) === norm(j.company_name) &&
                      norm(a.role) === norm(j.title),
                  );
                return (
                  <article key={j.id} className="card listing">
                    <span
                      className={
                        "badge " +
                        (m.score >= 70
                          ? "good"
                          : m.score >= 40
                            ? "warn"
                            : "bad")
                      }
                    >
                      {m.score}% cocok
                    </span>
                    <small>{j.company_name}</small>
                    <h2>{j.title}</h2>
                    <p>
                      {j.candidate_required_location} ·{" "}
                      {j.salary || "Gaji belum dicantumkan"}
                    </p>
                    <p>
                      <b>
                        {m.hits.length}/{j.tags.length} skill cocok
                      </b>
                      　{m.hits.join(", ") || "Belum ada"}
                    </p>
                    {m.missing.length > 0 && (
                      <p>Belum dikuasai: {m.missing.join(", ")}</p>
                    )}
                    <button disabled={saved} onClick={() => onSave(j)}>
                      {saved
                        ? "Sudah Dilamar / tersimpan"
                        : "Simpan ke wishlist"}
                    </button>
                    {saved && (
                      <button className="link" onClick={openList}>
                        Lihat di Lamaran saya →
                      </button>
                    )}
                  </article>
                );
              })}
              {list.length > 2 && <button className="alt" onClick={() => setExpanded(!expanded)}>{expanded ? "Tampilkan dua teratas" : "Lihat semua " + list.length + " lowongan"}</button>}
            </>
          )}
        </section>
      </div>
    </>
  );
}
