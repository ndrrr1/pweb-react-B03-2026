import { useRef, useState } from "react";
import {
  blank,
  log,
  modes,
  norm,
  type Application,
  type Mode,
  type Status,
} from "../types/model";
export default function Manual({
  apps,
  save,
  cancel,
}: {
  apps: Application[];
  save: (a: Application) => void;
  cancel: () => void;
}) {
  const [a, set] = useState(blank),
    [tags, skills] = useState(""),
    [error, err] = useState("");
  const form = useRef<HTMLFormElement>(null);
  function change<K extends keyof Application>(k: K, v: Application[K]) {
    set({ ...a, [k]: v });
    err("");
  }
  return (
    <>
      <header>
        <h1>Catat lamaran</h1>
        <p>Untuk lowongan yang kamu temukan sendiri.</p>
      </header>
      <form
        className="card form"
        ref={form}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const req = tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
          let key = "",
            msg = "";
          if (!a.company.trim()) {
            key = "company";
            msg = "Isi nama perusahaan.";
          } else if (!a.role.trim()) {
            key = "role";
            msg = "Isi posisi.";
          } else if (
            apps.some(
              (b) =>
                norm(a.company) === norm(b.company) &&
                norm(b.role) === norm(a.role),
            )
          ) {
            key = "company";
            msg = "Posisi ini sudah ada di Lamaran saya.";
          } else if (!req.length) {
            key = "skills";
            msg = "Isi minimal satu skill.";
          } else if (a.status === "APPLIED" && !a.cvVersion.trim()) {
            key = "cv";
            msg = "Isi versi CV.";
          } else if (a.status === "APPLIED" && !a.appliedDate) {
            key = "appliedDate";
            msg = "Isi tanggal melamar.";
          }
          if (key) {
            err(msg);
            form.current
              ?.querySelector<HTMLInputElement>('[name="' + key + '"]')
              ?.focus();
            return;
          }
          save({
            ...a,
            company: a.company.trim(),
            role: a.role.trim(),
            requiredSkills: req,
            activityLogs: [
              log(
                a.status === "APPLIED"
                  ? "Lamaran dikirim · " + a.cvVersion
                  : "Masuk wishlist",
              ),
            ],
          });
        }}
      >
        <label>
          Perusahaan
          <input
            name="company"
            required
            value={a.company}
            onChange={(e) => change("company", e.target.value)}
          />
        </label>
        <label>
          Posisi
          <input
            name="role"
            required
            value={a.role}
            onChange={(e) => change("role", e.target.value)}
          />
        </label>
        <label>
          Mode kerja
          <select
            aria-label="Mode kerja"
            value={a.workMode}
            onChange={(e) => change("workMode", e.target.value as Mode)}
          >
            {modes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Skill yang diminta
          <input
            required
            name="skills"
            value={tags}
            placeholder="React, CSS"
            onChange={(e) => skills(e.target.value)}
          />
        </label>
        <label>
          Status awal
          <select
            aria-label="Status awal"
            value={a.status}
            onChange={(e) => change("status", e.target.value as Status)}
          >
            <option value="WISHLIST">Wishlist · belum dikirim</option>
            <option value="APPLIED">Sudah mengirim lamaran</option>
          </select>
        </label>
        {a.status === "APPLIED" && (
          <>
            <label>
              Versi CV
              <input
                name="cv"
                required
                value={a.cvVersion}
                onChange={(e) => change("cvVersion", e.target.value)}
              />
            </label>
            <label>
              Tanggal melamar
              <input
                required
                type="date"
                name="appliedDate"
                value={a.appliedDate}
                onChange={(e) => change("appliedDate", e.target.value)}
              />
            </label>
          </>
        )}
        <p role="alert">{error}</p>
        <div className="actions">
          <button>Simpan</button>
          <button className="alt" type="button" onClick={cancel}>
            Batal
          </button>
        </div>
      </form>
    </>
  );
}
