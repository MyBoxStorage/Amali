"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./page.module.css";

const CATEGORIES = ["Todos", "Botox", "Preenchimento Labial", "Bioestimulador", "Harmonização Facial", "Rinomodelação"];

const RESULTS = [
  { id: 1, category: "Botox", label: "Botox — Testa e glabela", before: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80&fit=crop&facepad=3", after: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&fit=crop&facepad=3" },
  { id: 2, category: "Preenchimento Labial", label: "Preenchimento — Volume labial", before: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=400&q=80&fit=crop&facepad=3", after: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80&fit=crop&facepad=3" },
  { id: 3, category: "Harmonização Facial", label: "Harmonização Facial Completa", before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80&fit=crop&facepad=3", after: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&fit=crop&facepad=3" },
  { id: 4, category: "Bioestimulador", label: "Bioestimulador — Firmeza e brilho", before: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&q=80&fit=crop&facepad=3", after: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&q=80&fit=crop&facepad=3" },
  { id: 5, category: "Rinomodelação", label: "Rinomodelação não-cirúrgica", before: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=80&fit=crop&facepad=3", after: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=400&q=80&fit=crop&facepad=3" },
  { id: 6, category: "Botox", label: "Botox — Pés de galinha", before: "https://images.unsplash.com/photo-1525786220965-b01e6b5f6dd9?w=400&q=80&fit=crop&facepad=3", after: "https://images.unsplash.com/photo-1491349174775-aaaefdd81942?w=400&q=80&fit=crop&facepad=3" },
];

function BeforeAfterSlider({ before, after, label }: { before: string; after: string; label: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setPos(x);
  }, []);

  return (
    <div className={styles.sliderWrap} ref={ref}
      onMouseMove={e => { if (dragging.current) move(e.clientX); }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchMove={e => {
        if (dragging.current) {
          move(e.touches[0].clientX);
          e.preventDefault();
        }
      }}
      onTouchEnd={() => { dragging.current = false; }}
    >
      {/* AFTER (base) */}
      <div className={styles.sliderAfter}>
        <Image src={after} alt={`${label} - depois`} fill style={{ objectFit: "cover", objectPosition: "top" }} sizes="400px" />
        <span className={`${styles.sliderLabel} ${styles.sliderLabelAfter}`}>Depois</span>
      </div>
      {/* BEFORE (clip) */}
      <div className={styles.sliderBefore} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${label} - antes`} fill style={{ objectFit: "cover", objectPosition: "top" }} sizes="400px" />
        <span className={`${styles.sliderLabel} ${styles.sliderLabelBefore}`}>Antes</span>
      </div>
      {/* HANDLE */}
      <div className={styles.sliderHandle} style={{ left: `${pos}%` }}
        onMouseDown={() => { dragging.current = true; }}
        onTouchStart={() => { dragging.current = true; }}
      >
        <div className={styles.sliderLine} />
        <div className={styles.sliderBtn}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l-6-6 6-6M15 6l6 6-6 6" /></svg>
        </div>
        <div className={styles.sliderLine} />
      </div>
      <p className={styles.sliderCaption}>{label}</p>
    </div>
  );
}

export default function AntesDepoisPage() {
  const [active, setActive] = useState("Todos");
  const filtered = active === "Todos" ? RESULTS : RESULTS.filter(r => r.category === active);

  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px", textAlign: "center" }}>
        <div className="container">
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Resultados Reais</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,5vw,4rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>Antes e Depois</h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
            Resultados reais de pacientes reais. Deslize o controle para ver a transformação.
          </p>
        </div>
      </section>

      <section className="section section--off-white">
        <div className="container">
          <div className={styles.filters}>
            {CATEGORIES.map(cat => (
              <button key={cat} className={`${styles.filter} ${active === cat ? styles.filterActive : ""}`} onClick={() => setActive(cat)}>{cat}</button>
            ))}
          </div>
          <div className={styles.grid}>
            {filtered.map(r => (
              <BeforeAfterSlider key={r.id} before={r.before} after={r.after} label={r.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--primary" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Escreva seu próprio antes e depois</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Agende sua avaliação gratuita e descubra o protocolo ideal para você.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Quero minha transformação <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
