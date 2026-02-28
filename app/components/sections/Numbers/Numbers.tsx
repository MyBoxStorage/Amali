"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Numbers.module.css";

const NUMBERS = [
  { value: 25, suffix: "+", label: "Anos de experiência", desc: "Uma história construída com dedicação e resultados reais." },
  { value: 5, suffix: "", label: "Unidades em SP", desc: "Presente nas principais regiões de São Paulo." },
  { value: 10000, suffix: "+", label: "Pacientes atendidos", desc: "Mais de uma década transformando vidas com estética." },
  { value: 98, suffix: "%", label: "Taxa de satisfação", desc: "Resultado de protocolos exclusivos e cuidado humanizado." },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count >= 1000 ? `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}k` : count}
      {suffix}
    </span>
  );
}

export default function Numbers() {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className="container">
        <div className={styles.grid}>
          {NUMBERS.map((item, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.number}>
                <Counter value={item.value} suffix={item.suffix} />
              </div>
              <div className={styles.label}>{item.label}</div>
              <div className={styles.divider} />
              <p className={styles.desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
