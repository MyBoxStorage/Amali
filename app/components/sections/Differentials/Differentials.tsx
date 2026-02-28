import Image from "next/image";
import { ShieldCheck, Award, Users, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./Differentials.module.css";

const ITEMS: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: ShieldCheck,
    title: "Segurança Clínica",
    desc: "Todos os procedimentos são realizados por profissionais certificados, com produtos registrados e protocolos rigorosos de segurança.",
  },
  {
    icon: Award,
    title: "+25 Anos de Experiência",
    desc: "Mais de duas décadas no mercado de estética avançada, com histórico comprovado de resultados e atualização constante em técnicas.",
  },
  {
    icon: Users,
    title: "5 Unidades em SP",
    desc: "Presente em Guarulhos, Artur Alvim, Barra Funda, Praça da Árvore e Santana, levando excelência onde você está.",
  },
  {
    icon: Sparkles,
    title: "Resultados Naturais",
    desc: "Nossa filosofia é realçar sua beleza natural, respeitando sua anatomia e entregando resultados que você e os outros vão notar.",
  },
];

export default function Differentials() {
  return (
    <section className={`section section--white ${styles.section}`}>
      <div className="container">
        <div className={styles.inner}>
          {/* LEFT: IMAGE */}
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <Image
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=85&fit=crop"
                alt="Clínica Amali Estética"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className={styles.imageCard}>
                <span className={styles.imageCardNum}>Método</span>
                <span className={styles.imageCardText}>Amali 360°</span>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div className={styles.contentCol}>
            <span className="section-header__eyebrow">Por que escolher a Amali</span>
            <h2 className={styles.title}>
              Diferenciais que fazem a{" "}
              <em style={{ fontStyle: "italic", color: "var(--color-primary)" }}>diferença</em>
            </h2>
            <div className="divider divider--left" />
            <p className={styles.subtitle}>
              Nossa abordagem combina tecnologia de ponta, técnica refinada e cuidado
              humanizado para entregar a transformação que você merece com total segurança.
            </p>

            <div className={styles.items}>
              {ITEMS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className={styles.item}>
                    <div className={styles.itemIcon}>
                      <Icon size={28} />
                    </div>
                    <div>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.itemDesc}>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
