import { useState, useEffect } from "react";
const questions = [
  "Ceritakan proyek yang paling kamu banggakan. Apa kontribusimu?",
  "Bagaimana kamu mencari penyebab bug yang sulit diulang?",
  "Bagaimana kamu membagi pekerjaan saat deadline dekat?",
  "Apa yang kamu lakukan saat menerima masukan di code review?",
  "Skill apa yang ingin kamu pelajari selama magang?",
];
export default function Timer() {
  const [i, question] = useState(0),
    [sec, time] = useState(120),
    [run, start] = useState(false);
  useEffect(() => {
    if (!run) return;
    const timer = setInterval(() => time((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [run]);
  useEffect(() => {
    if (sec === 0) start(false);
  }, [sec]);
  function reset() {
    start(false);
    time(120);
  }
  return (
    <section className="card">
      <small>Pertanyaan {i + 1} dari 5</small>
      <h3>{questions[i]}</h3>
      <p className="clock">
        {String(Math.floor(sec / 60)).padStart(2, "0")}:
        {String(sec % 60).padStart(2, "0")}
      </p>
      <div className="actions">
        <button disabled={sec === 0} onClick={() => start(!run)}>
          {run ? "Jeda" : "Mulai"}
        </button>
        <button className="alt" onClick={reset}>
          Reset
        </button>
        <button
          className="alt"
          onClick={() => {
            reset();
            question((i + 1) % 5);
          }}
        >
          Soal berikutnya
        </button>
      </div>
    </section>
  );
}
