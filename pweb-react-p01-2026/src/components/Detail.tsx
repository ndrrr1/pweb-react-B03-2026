import { useState } from "react";
import {
  names,
  modes,
  transitions,
  log,
  uid,
  type Application,
  type Status,
  type Mode,
} from "../types/model";
import { date, ghost } from "../utils/rules";
import Timer from "./Timer";
export default function Detail({
  a,
  update,
  back,
  remove,
}: {
  a: Application;
  update: (v: Application) => void;
  back: () => void;
  remove: () => void;
}) {
  const [tab, select] = useState("Persiapan"),
    [target, to] = useState<Status | "">(""),
    [cv, setCv] = useState(""),
    [day, setDay] = useState(""),
    [when, setWhen] = useState(""),
    [pay, setPay] = useState(""),
    [mode, setMode] = useState<Mode>(a.workMode),
    [item, setItem] = useState(""),
    [note, setNote] = useState("");
  return (
    <>
      <button className="link" onClick={back}>
        ← Lamaran saya
      </button>
      <header>
        <small>{a.company}</small>
        <h1>{a.role}</h1>
        <p>
          {a.workMode}
          {a.cvVersion && " · CV: " + a.cvVersion}
          {a.appliedDate && " · Dikirim " + a.appliedDate}
          {a.interviewDateTime && " · Interview " + date(a.interviewDateTime)}
        </p>
      </header>
      <div className="detailgrid">
        <section className="card">
          <small>Status lamaran</small>
          <h2>{names[a.status]}</h2>
          {ghost(a) && (
            <p className="alert">
              Rawan ghosting · lebih dari 14 hari tanpa perubahan status.
            </p>
          )}
          {transitions[a.status].length > 0 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!target || !transitions[a.status].includes(target)) return;
                if (target === "APPLIED" && (!cv.trim() || !day)) return;
                if (target === "INTERVIEW" && !when) return;
                if (
                  target === "OFFER" &&
                  (!Number.isFinite(Number(pay)) || Number(pay) <= 0 || !modes.includes(mode))
                ) return;
                const timestamp = new Date().toISOString();
                update({
                  ...a,
                  status: target,
                  lastUpdatedAt: timestamp,
                  ...(target === "APPLIED"
                    ? { cvVersion: cv.trim(), appliedDate: day }
                    : {}),
                  ...(target === "INTERVIEW"
                    ? { interviewDateTime: when }
                    : {}),
                  ...(target === "OFFER"
                    ? { salaryOffer: Number(pay), workMode: mode }
                    : {}),
                  activityLogs: [
                    ...a.activityLogs,
                    log("Status → " + names[target]),
                  ],
                });
                to("");
              }}
            >
              <label>
                Perbarui status
                <select
                  aria-label="Perbarui status"
                  required
                  value={target}
                  onChange={(e) => to(e.target.value as Status | "")}
                >
                  <option value="">Pilih tahap berikutnya</option>
                  {transitions[a.status].map((s) => (
                    <option key={s} value={s}>
                      {names[s]}
                    </option>
                  ))}
                </select>
              </label>
              {target === "APPLIED" && (
                <>
                  <label>
                    Versi CV
                    <input
                      required
                      pattern=".*\S.*"
                      value={cv}
                      onChange={(e) => setCv(e.target.value)}
                    />
                  </label>
                  <label>
                    Tanggal melamar
                    <input
                      required
                      type="date"
                      value={day}
                      onChange={(e) => setDay(e.target.value)}
                    />
                  </label>
                </>
              )}
              {target === "INTERVIEW" && (
                <label>
                  Jadwal interview
                  <input
                    type="datetime-local"
                    required
                    value={when}
                    onChange={(e) => setWhen(e.target.value)}
                  />
                </label>
              )}
              {target === "OFFER" && (
                <>
                  <label>
                    Uang saku per bulan (Rp)
                    <input
                      type="number"
                      min="1"
                      required
                      value={pay}
                      onChange={(e) => setPay(e.target.value)}
                    />
                  </label>
                  <label>
                    Mode kerja
                    <select
                      aria-label="Mode kerja"
                      value={mode}
                      onChange={(e) => setMode(e.target.value as Mode)}
                    >
                      {modes.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {target && <button>Simpan status</button>}
            </form>
          ) : (
            <p>Tahap akhir seleksi.</p>
          )}
          {["APPLIED", "SCREENING"].includes(a.status) && (
            <button
              className="alt"
              onClick={() =>
                update({
                  ...a,
                  lastUpdatedAt: new Date(
                    Date.parse(a.lastUpdatedAt) - 15 * 86400000,
                  ).toISOString(),
                })
              }
            >
              Simulasi +15 hari
            </button>
          )}
          <hr />
          <button className="danger" onClick={remove}>
            Hapus lamaran
          </button>
        </section>
        <section>
          <div className="tabs">
            {["Persiapan", "Riwayat", "Latihan interview"].map((t) => (
              <button
                key={t}
                className={tab === t ? "selected" : "alt"}
                onClick={() => select(t)}
              >
                {t}
              </button>
            ))}
          </div>
          {tab === "Persiapan" ? (
            <div className="card">
              <h2>Checklist persiapan</h2>
              <p>
                {a.checklist.filter((t) => t.done).length}/{a.checklist.length}{" "}
                selesai
              </p>
              <progress
                max={a.checklist.length || 1}
                value={a.checklist.filter((t) => t.done).length}
              />
              {a.checklist.map((t) => (
                <div className="task" key={t.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() =>
                        update({
                          ...a,
                          checklist: a.checklist.map((c) =>
                            c.id === t.id ? { ...c, done: !c.done } : c,
                          ),
                        })
                      }
                    />
                    {t.text}
                  </label>
                  <button
                    className="link"
                    aria-label={"Hapus " + t.text}
                    onClick={() =>
                      update({
                        ...a,
                        checklist: a.checklist.filter((c) => c.id !== t.id),
                      })
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (item.trim()) {
                    update({
                      ...a,
                      checklist: [
                        ...a.checklist,
                        { id: uid(), text: item.trim(), done: false },
                      ],
                    });
                    setItem("");
                  }
                }}
              >
                <label>
                  Tambah persiapan
                  <input
                    required
                    placeholder="Contoh: rapikan portofolio"
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                  />
                </label>
                <button>Tambah tugas</button>
              </form>
            </div>
          ) : tab === "Riwayat" ? (
            <div className="card">
              <h2>Riwayat lamaran</h2>
              {a.activityLogs.toReversed().map((l) => (
                <p key={l.id}>
                  <small>{date(l.timestamp)}</small>
                  <br />
                  {l.message}
                </p>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (note.trim()) {
                    update({
                      ...a,
                      activityLogs: [...a.activityLogs, log(note.trim())],
                    });
                    setNote("");
                  }
                }}
              >
                <label>
                  Catatan baru
                  <input
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </label>
                <button>Simpan catatan</button>
              </form>
            </div>
          ) : (
            <Timer />
          )}
        </section>
      </div>
    </>
  );
}
