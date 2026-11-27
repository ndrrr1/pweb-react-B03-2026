import { useEffect, useRef, useState } from "react";
import { blank, log, norm, type Application, type Job } from "./types/model";
import { conflicts, date } from "./utils/rules";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Explore from "./components/Explore";
import Tracker from "./components/Tracker";
import Manual from "./components/Manual";
import Detail from "./components/Detail";
import Stats from "./components/Stats";
type Screen =
  "Lowongan" | "Lamaran saya" | "Statistik & offer" | "detail" | "manual";
export default function App() {
  const [page, go] = useState<Screen>("Lowongan"),
    [apps, store] = useLocalStorage<Application[]>("amu.applications.v1", []),
    [skills, setSkills] = useLocalStorage<string[]>("amu.skills.v1", [
      "React",
      "TypeScript",
      "CSS",
    ]),
    [id, select] = useState(""),
    [removed, undo] = useState<Application | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const current = apps.find((a) => a.id === id);
  function navigate(s: Screen) {
    go(s);
    window.scrollTo(0, 0);
  }
  function detail(id: string) {
    select(id);
    navigate("detail");
  }
  function add(a: Application) {
    store((all) =>
      all.some(
        (b) =>
          norm(b.company) === norm(a.company) && norm(b.role) === norm(a.role),
      )
        ? all
        : [a, ...all],
    );
  }
  function saveJob(j: Job) {
    add({
      ...blank(),
      company: j.company_name,
      role: j.title,
      workMode: /hybrid/i.test(j.candidate_required_location)
        ? "Hybrid"
        : /onsite/i.test(j.candidate_required_location)
          ? "Onsite"
          : "Remote",
      requiredSkills: j.tags,
      activityLogs: [log("Disimpan ke wishlist")],
    });
  }
  function remove(a: Application) {
    if (timer.current) clearTimeout(timer.current);
    store((all) => all.filter((x) => x.id !== a.id));
    undo(a);
    timer.current = setTimeout(() => undo(null), 5000);
    navigate("Lamaran saya");
  }
  return (
    <>
      <nav>
        <div className="navinner">
          <button className="brand" onClick={() => navigate("Lowongan")}>
            <i>m</i>Aku Mw Magang
          </button>
          <div className="navtabs">
            {(["Lowongan", "Lamaran saya", "Statistik & offer"] as const).map(
              (s) => (
                <button
                  key={s}
                  aria-current={
                    page === s ||
                    (s === "Lamaran saya" &&
                      ["detail", "manual"].includes(page))
                      ? "page"
                      : undefined
                  }
                  onClick={() => navigate(s)}
                >
                  {s}
                </button>
              ),
            )}
          </div>
        </div>
      </nav>
      <main>
        {conflicts(apps).map(([a, b]) => (
          <div className="alert" key={a.id + b.id}>
            <b>Interview bentrok</b> · {a.company} ({date(a.interviewDateTime)})
            dan {b.company} ({date(b.interviewDateTime)}), selisih kurang dari
            satu jam.
          </div>
        ))}
        {page === "Lowongan" ? (
          <Explore
            apps={apps}
            skills={skills}
            onSkills={setSkills}
            onSave={saveJob}
            openList={() => navigate("Lamaran saya")}
          />
        ) : page === "manual" ? (
          <Manual
            apps={apps}
            save={(a) => {
              add(a);
              detail(a.id);
            }}
            cancel={() => navigate("Lamaran saya")}
          />
        ) : page === "detail" && current ? (
          <Detail
            a={current}
            key={current.id}
            update={(a) =>
              store((all) => all.map((b) => (b.id === a.id ? a : b)))
            }
            back={() => navigate("Lamaran saya")}
            remove={() => remove(current)}
          />
        ) : page === "Statistik & offer" ? (
          <Stats apps={apps} skills={skills} />
        ) : (
          <Tracker
            apps={apps}
            skills={skills}
            open={detail}
            manual={() => navigate("manual")}
            browse={() => navigate("Lowongan")}
          />
        )}
      </main>
      {removed && (
        <div className="toast" role="status">
          {removed.company} dihapus.{" "}
          <button
            onClick={() => {
              if (timer.current) clearTimeout(timer.current);
              add(removed);
              undo(null);
            }}
          >
            Urungkan
          </button>
        </div>
      )}
    </>
  );
}
