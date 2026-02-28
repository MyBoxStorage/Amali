"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <section className={styles.hero}>
      {/* BG OVERLAY */}
      <div className={styles.bg}>
        <Image
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=85&fit=crop"
          alt="Amali Estética Avançada"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
          sizes="100vw"
        />
        <div className={styles.overlay} />
      </div>

      {/* DECORATIVE */}
      <div className={styles.decor1} />
      <div className={styles.decor2} />

      <div className={`container ${styles.content}`}>
        <div className={styles.left}>
          {/* EYEBROW */}
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            <span>+25 anos transformando vidas</span>
            <span className={styles.eyebrowDot} />
          </div>

          {/* TITLE */}
          <h1 className={styles.title} ref={titleRef}>
            Resultados reais.{" "}
            <em className={styles.titleEm}>Beleza</em>{" "}
            que dura.
          </h1>

          {/* SUBTITLE */}
          <p className={styles.subtitle}>
            Protocolos exclusivos de harmonização facial com segurança clínica,
            técnica avançada e resultados naturais que transformam sua autoestima.
          </p>

          {/* PROOF */}
          <div className={styles.proof}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#C49A6C" color="#C49A6C" />
              ))}
              <span className={styles.starsText}>4.9 · +10.000 pacientes</span>
            </div>
          </div>

          {/* CTAS */}
          <div className={styles.ctas}>
            <Link href="/contato" className="btn btn--rose btn--lg">
              Agendar Avaliação Gratuita
              <ArrowRight size={18} />
            </Link>
            <Link href="/procedimentos" className="btn btn--outline-white btn--lg">
              Ver Procedimentos
            </Link>
          </div>

          {/* STATS */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>25+</span>
              <span className={styles.statLabel}>Anos de experiência</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>5</span>
              <span className={styles.statLabel}>Unidades em SP</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>10k+</span>
              <span className={styles.statLabel}>Pacientes atendidos</span>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className={styles.right}>
          <div className={styles.card}>
            <div className={styles.cardBadge}>Avaliação Gratuita</div>
            <h3 className={styles.cardTitle}>Inicie sua transformação hoje</h3>
            <p className={styles.cardText}>
              Converse com uma de nossas especialistas e descubra o protocolo ideal para você.
            </p>
            <Link href="/contato" className={`btn btn--primary ${styles.cardBtn}`}>
              Quero minha avaliação →
            </Link>
            <div className={styles.cardNote}>
              Sem compromisso · 100% gratuito
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className={styles.scroll}>
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Conheça nossos procedimentos</span>
      </div>
    </section>
  );
}
