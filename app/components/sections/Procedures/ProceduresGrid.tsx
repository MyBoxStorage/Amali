import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./ProceduresGrid.module.css";

const PROCEDURES = [
  {
    slug: "botox",
    name: "Botox",
    desc: "Suavize linhas de expressão e recupere uma aparência jovem e natural com a toxina botulínica.",
    tag: "Mais Procurado",
    img: "https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=600&q=80&fit=crop",
    cta: "Quero suavizar minhas linhas",
  },
  {
    slug: "preenchimento-labial",
    name: "Preenchimento Labial",
    desc: "Lábios mais volumosos, definidos e sensuais com resultados naturais e duradouros.",
    tag: "Tendência",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop",
    cta: "Quero meu preenchimento labial",
  },
  {
    slug: "bioestimulador",
    name: "Bioestimulador",
    desc: "Estimule a produção natural de colágeno e reverta os sinais do envelhecimento de dentro para fora.",
    tag: "Inovação",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&fit=crop",
    cta: "Quero estimular meu colágeno",
  },
  {
    slug: "harmonizacao-facial",
    name: "Harmonização Facial",
    desc: "Conjunto de técnicas que equilibram e harmonizam os traços do rosto de forma personalizada.",
    tag: "Completo",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop",
    cta: "Quero minha harmonização",
  },
  {
    slug: "rinomodelacao",
    name: "Rinomodelação",
    desc: "Corrija e defina o nariz sem cirurgia, com resultados imediatos e recuperação mínima.",
    tag: "Sem Cirurgia",
    img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&q=80&fit=crop",
    cta: "Quero minha rinomodelação",
  },
  {
    slug: "lipoenzimatica",
    name: "Lipoenzimática",
    desc: "Reduza gordura localizada com enzimas que dissolvem as células de gordura de forma segura.",
    tag: "Corporal",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&fit=crop",
    cta: "Quero eliminar gordura localizada",
  },
];

export default function ProceduresGrid() {
  return (
    <section className={`section section--off-white ${styles.section}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-header__eyebrow">Nossos Procedimentos</span>
          <h2 className="section-header__title">
            Protocolos exclusivos para <em style={{ fontStyle: "italic", color: "var(--color-primary)" }}>cada resultado</em>
          </h2>
          <div className="divider" />
          <p className="section-header__subtitle">
            Cada procedimento é personalizado para seu perfil, garantindo resultados naturais,
            seguros e duradouros sob supervisão de especialistas certificados.
          </p>
        </div>

        <div className={styles.grid}>
          {PROCEDURES.map((proc) => (
            <div key={proc.slug} className={styles.card}>
              <div className={styles.cardImg}>
                <Image
                  src={proc.img}
                  alt={proc.name}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={styles.cardOverlay} />
                <span className={styles.cardTag}>{proc.tag}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardName}>{proc.name}</h3>
                <p className={styles.cardDesc}>{proc.desc}</p>
                <Link href={`/procedimentos/${proc.slug}`} className={styles.cardBtn}>
                  {proc.cta}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="/procedimentos" className="btn btn--outline">
            Ver todos os procedimentos
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
