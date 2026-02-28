"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./page.module.css";

const PROCEDURES = [
  { slug: "botox", name: "Botox", tag: "Mais Procurado", desc: "Suavize linhas de expressão e recupere uma aparência jovem e natural com a toxina botulínica aplicada por especialistas.", img: "https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=600&q=80&fit=crop", cta: "Quero suavizar minhas linhas" },
  { slug: "preenchimento-labial", name: "Preenchimento Labial", tag: "Tendência", desc: "Lábios mais volumosos, definidos e sensuais com resultados naturais e duradouros com ácido hialurônico premium.", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop", cta: "Quero meu preenchimento labial" },
  { slug: "bioestimulador", name: "Bioestimulador", tag: "Inovação", desc: "Estimule a produção natural de colágeno e reverta os sinais do envelhecimento de dentro para fora com resultados progressivos.", img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&fit=crop", cta: "Quero estimular meu colágeno" },
  { slug: "harmonizacao-facial", name: "Harmonização Facial", tag: "Completo", desc: "Protocolo personalizado que combina múltiplas técnicas para equilibrar e harmonizar cada traço do seu rosto.", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop", cta: "Quero minha harmonização" },
  { slug: "rinomodelacao", name: "Rinomodelação", tag: "Sem Cirurgia", desc: "Corrija e defina o nariz sem cirurgia com resultados imediatos, sem anestesia geral e com recuperação mínima.", img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&q=80&fit=crop", cta: "Quero minha rinomodelação" },
  { slug: "lipoenzimatica", name: "Lipoenzimática", tag: "Corporal", desc: "Reduza gordura localizada com enzimas que dissolvem as células de gordura de forma segura e eficaz.", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&fit=crop", cta: "Quero eliminar gordura localizada" },
];

export default function ProcedimentosPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px", textAlign: "center" }}>
        <div className="container">
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Protocolos Exclusivos</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,5vw,4rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Nossos Procedimentos
          </h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, maxWidth: 600, margin: "0 auto 2rem" }}>
            Cada procedimento é personalizado para o seu perfil, garantindo resultados naturais, seguros e duradouros sob supervisão de especialistas certificados.
          </p>
          <Link href="/contato" className="btn btn--rose btn--lg">Agendar Avaliação Gratuita <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="section section--off-white">
        <div className="container">
          <div className={styles.grid}>
            {PROCEDURES.map((proc) => (
              <div key={proc.slug} className={styles.card}>
                <div className={styles.cardImage}>
                  <Image src={proc.img} alt={proc.name} fill style={{ objectFit: "cover" }} sizes="33vw" />
                  <div className={styles.cardOverlay} />
                  <span className={styles.cardTag}>{proc.tag}</span>
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardName}>{proc.name}</h2>
                  <p className={styles.cardDesc}>{proc.desc}</p>
                  <Link href={`/procedimentos/${proc.slug}`} className={styles.cardLink}>
                    {proc.cta} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--primary" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Não sabe qual procedimento é ideal para você?</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem", maxWidth: 500, margin: "0 auto 2rem" }}>Nossa avaliação gratuita analisa seu rosto e indica o protocolo personalizado certo para seus objetivos.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Quero minha avaliação gratuita <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
