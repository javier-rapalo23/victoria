"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "./config";

type Paso = "intro" | "razones" | "pregunta" | "si";

const fill = (s: string) => s.replace("{nombre}", config.nombre);

export default function Home() {
  const [paso, setPaso] = useState<Paso>("intro");
  const [razon, setRazon] = useState(0);
  const [intentosNo, setIntentosNo] = useState(0);
  const [posNo, setPosNo] = useState<{ x: number; y: number } | null>(null);
  const zonaRef = useRef<HTMLDivElement>(null);

  const escaparNo = () => {
    const zona = zonaRef.current;
    if (!zona) return;
    const r = zona.getBoundingClientRect();
    const margen = 60;
    setPosNo({
      x: Math.random() * (r.width - margen * 2) - (r.width / 2 - margen),
      y: Math.random() * (r.height - margen) - (r.height / 2 - margen / 2),
    });
    setIntentosNo((n) => n + 1);
  };

  const textoNo = config.textosNo[Math.min(intentosNo, config.textosNo.length - 1)];
  const escalaSi = 1 + Math.min(intentosNo, 8) * 0.15;

  return (
    <main className="cielo">
      <Nubes />
      {paso === "si" && <LluviaCorazones />}

      <section className="tarjeta" key={paso}>
        {paso === "intro" && (
          <>
            <div className="icono flotar">☁️</div>
            <h1>{fill(config.saludo)}</h1>
            <p>{config.intro}</p>
            <button className="btn btn-si" onClick={() => setPaso("razones")}>
              Ver ✨
            </button>
          </>
        )}

        {paso === "razones" && (
          <>
            <span className="contador">
              {razon + 1} / {config.razones.length}
            </span>
            <div className="burbuja" key={razon}>
              {config.razones[razon]}
            </div>
            <button
              className="btn btn-si"
              onClick={() =>
                razon < config.razones.length - 1 ? setRazon(razon + 1) : setPaso("pregunta")
              }
            >
              {razon < config.razones.length - 1 ? "Siguiente ☁️" : "Ahora sí… 💙"}
            </button>
          </>
        )}

        {paso === "pregunta" && (
          <>
            <div className="icono latir">💙</div>
            <h1>{config.pregunta}</h1>
            <div className="zona-botones" ref={zonaRef}>
              <button
                className="btn btn-si"
                style={{ transform: `scale(${escalaSi})` }}
                onClick={() => setPaso("si")}
              >
                ¡Sí! 💙
              </button>
              <button
                className="btn btn-no"
                style={posNo ? { transform: `translate(${posNo.x}px, ${posNo.y}px)` } : undefined}
                onMouseEnter={escaparNo}
                onClick={escaparNo}
                onTouchStart={(e) => {
                  e.preventDefault();
                  escaparNo();
                }}
              >
                {textoNo}
              </button>
            </div>
          </>
        )}

        {paso === "si" && (
          <>
            <div className="icono latir">💙</div>
            <h1>{config.tituloSi}</h1>
            <p>{config.mensajeSi}</p>
            <p className="firma">— {config.firma}</p>
            <p className="fecha">{new Date().toLocaleDateString("es", { dateStyle: "long" })}</p>
          </>
        )}
      </section>
    </main>
  );
}

function Nubes() {
  return (
    <div className="nubes" aria-hidden>
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="nube"
          style={{
            top: `${8 + i * 12}%`,
            animationDuration: `${28 + i * 6}s`,
            animationDelay: `${-i * 7}s`,
            transform: `scale(${0.6 + (i % 3) * 0.3})`,
          }}
        />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={`s${i}`}
          className="destello"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 5) * 0.6}s`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function LluviaCorazones() {
  const [items, setItems] = useState<{ id: number; left: number; dur: number; emoji: string }[]>([]);
  useEffect(() => {
    const emojis = ["💙", "🤍", "🩷", "☁️", "✨"];
    setItems(
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        dur: 4 + Math.random() * 5,
        emoji: emojis[i % emojis.length],
      }))
    );
  }, []);
  return (
    <div className="lluvia" aria-hidden>
      {items.map((c) => (
        <span
          key={c.id}
          style={{ left: `${c.left}%`, animationDuration: `${c.dur}s`, animationDelay: `${(c.id % 10) * 0.4}s` }}
        >
          {c.emoji}
        </span>
      ))}
    </div>
  );
}
