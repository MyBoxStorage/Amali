"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import styles from "./Testimonials.module.css";

const TESTIMONIALS = [
  {
    name: "Ana Paula M.",
    unit: "Guarulhos",
    text: "Fiz minha harmonização facial na Amali e o resultado superou todas as minhas expectativas. Ficou muito natural, exatamente o que eu queria. A equipe é super atenciosa e me explica cada passo do processo.",
    stars: 5,
    procedure: "Harmonização Facial",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80&fit=crop&facepad=2",
  },
  {
    name: "Camila S.",
    unit: "Barra Funda",
    text: "O botox que fiz aqui mudou minha vida! Sempre fui insegura com as linhas de expressão e depois do procedimento me sinto muito mais confiante. Profissionalismo e carinho em cada detalhe.",
    stars: 5,
    procedure: "Botox",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80&fit=crop&facepad=2",
  },
  {
    name: "Fernanda R.",
    unit: "Santana",
    text: "Indico a Amali de olhos fechados. O bioestimulador de colágeno foi uma revolução para minha pele. Em poucos meses já vi diferença real. A atenção que recebo em cada consulta é incomparável.",
    stars: 5,
    procedure: "Bioestimulador",
    img: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&q=80&fit=crop&facepad=2",
  },
  {
    name: "Juliana K.",
    unit: "Praça da Árvore",
    text: "Fiz o preenchimento labial e amei o resultado! Muito natural e duradouro. A profissional foi extremamente cuidadosa, me deixou à vontade e o resultado ficou exatamente como eu sonhava.",
    stars: 5,
    procedure: "Preenchimento Labial",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80&fit=crop&facepad=2",
  },
  {
    name: "Mariana T.",
    unit: "Artur Alvim",
    text: "A Amali é uma das melhores clínicas que já fui. Ambiente limpo e moderno, equipe super qualificada e os resultados são incríveis. Já fiz botox e harmonização e pretendo continuar.",
    stars: 5,
    procedure: "Harmonização Facial",
    img: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=150&q=80&fit=crop&facepad=2",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  const visible = [
    TESTIMONIALS[(current) % TESTIMONIALS.length],
    TESTIMONIALS[(current + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(current + 2) % TESTIMONIALS.length],
  ];

  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.bgPattern} />
      <div className="container">
        <div className="section-header">
          <span className="section-header__eyebrow">Depoimentos</span>
          <h2 className="section-header__title section-header__title--white">
            O que nossas pacientes dizem
          </h2>
          <div className="divider" />
          <p className="section-header__subtitle section-header__subtitle--white">
            Histórias reais de transformação e autoestima restaurada.
          </p>
        </div>

        <div className={styles.slider}>
          {visible.map((t, i) => (
            <div key={`${current}-${i}`} className={`${styles.card} ${i === 1 ? styles.cardCenter : ""}`}>
              <Quote size={32} className={styles.quoteIcon} />
              <p className={styles.text}>{t.text}</p>
              <div className={styles.stars}>
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={14} fill="#C49A6C" color="#C49A6C" />
                ))}
              </div>
              <div className={styles.author}>
                <div className={styles.authorImg}>
                  <Image src={t.img} alt={t.name} fill style={{ objectFit: "cover" }} sizes="60px" />
                </div>
                <div>
                  <p className={styles.authorName}>{t.name}</p>
                  <p className={styles.authorInfo}>{t.procedure} · {t.unit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <button className={styles.btn} onClick={prev} aria-label="Anterior">
            <ChevronLeft size={20} />
          </button>
          <div className={styles.dots}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <button className={styles.btn} onClick={next} aria-label="Próximo">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
