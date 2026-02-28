import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import styles from "./HomeCTA.module.css";

export default function HomeCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <span className="badge badge--white">Avaliação 100% gratuita</span>
            <h2 className={styles.title}>
              Sua transformação começa com <em>uma conversa</em>
            </h2>
            <p className={styles.subtitle}>
              Agende agora sua avaliação gratuita com uma de nossas especialistas.
              Sem compromisso. Sem julgamento. Só cuidado.
            </p>
            <div className={styles.actions}>
              <Link href="/contato" className="btn btn--rose btn--lg">
                Agendar Avaliação Gratuita
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/5511933302691?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20gratuita."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-white btn--lg"
              >
                <Phone size={18} />
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
          <div className={styles.deco}>
            <div className={styles.circle1} />
            <div className={styles.circle2} />
            <div className={styles.pill}>
              <span className={styles.pillNum}>10.000+</span>
              <span className={styles.pillText}>pacientes transformadas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
