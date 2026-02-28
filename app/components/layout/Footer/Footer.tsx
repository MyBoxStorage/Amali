import Link from "next/link";
import { Instagram, Phone, MapPin, Mail, Clock } from "lucide-react";
import styles from "./Footer.module.css";

const UNITS = [
  { name: "Guarulhos", address: "Av. Salgado Filho, 1913, sala 4" },
  { name: "Artur Alvim", address: "Rua Dr. Campos Moura, 162, sala 4" },
  { name: "Barra Funda", address: "Rua Dr. Alfredo De Castro, 200, conj 1707" },
  { name: "Praça da Árvore", address: "Av. Jabaquara, 891, sala 11" },
  { name: "Santana", address: "Rua Duarte Azevedo, 431, sala 41" },
];

const PROCEDURES = [
  { label: "Botox", href: "/procedimentos/botox" },
  { label: "Preenchimento Labial", href: "/procedimentos/preenchimento-labial" },
  { label: "Bioestimulador", href: "/procedimentos/bioestimulador" },
  { label: "Harmonização Facial", href: "/procedimentos/harmonizacao-facial" },
  { label: "Rinomodelação", href: "/procedimentos/rinomodelacao" },
  { label: "Lipoenzimática", href: "/procedimentos/lipoenzimatica" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className="container">
          <div className={styles.grid}>
            {/* BRAND */}
            <div className={styles.brand}>
              <div className={styles.logo}>
                <div className={styles.logoMark}>
                  <span className={styles.logoA}>A</span>
                </div>
                <div className={styles.logoText}>
                  <span className={styles.logoName}>Amali</span>
                  <span className={styles.logoSub}>Estética Avançada</span>
                </div>
              </div>
              <p className={styles.brandDesc}>
                Referência em harmonização facial com mais de 25 anos de experiência.
                5 unidades em São Paulo com protocolos exclusivos e resultados naturais.
              </p>
              <div className={styles.social}>
                <a
                  href="https://www.instagram.com/amaliesteticaavancada/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://wa.me/5511933302691"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="WhatsApp"
                >
                  <Phone size={18} />
                </a>
              </div>
            </div>

            {/* PROCEDURES */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Procedimentos</h4>
              <ul className={styles.colList}>
                {PROCEDURES.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={styles.colLink}>{p.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* LINKS */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Institucional</h4>
              <ul className={styles.colList}>
                <li><Link href="/sobre" className={styles.colLink}>Sobre a Amali</Link></li>
                <li><Link href="/unidades" className={styles.colLink}>Nossas Unidades</Link></li>
                <li><Link href="/antes-e-depois" className={styles.colLink}>Antes e Depois</Link></li>
                <li><Link href="/blog" className={styles.colLink}>Blog</Link></li>
                <li><Link href="/contato" className={styles.colLink}>Contato</Link></li>
                <li><Link href="/politica-de-privacidade" className={styles.colLink}>Política de Privacidade</Link></li>
              </ul>
            </div>

            {/* UNITS */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Unidades</h4>
              <ul className={styles.unitsList}>
                {UNITS.map((u) => (
                  <li key={u.name} className={styles.unitItem}>
                    <MapPin size={14} className={styles.unitIcon} />
                    <div>
                      <span className={styles.unitName}>{u.name}</span>
                      <span className={styles.unitAddr}>{u.address}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} Amali Estética Avançada. CNPJ 00.000.000/0001-00.
              Todos os direitos reservados.
            </p>
            <p className={styles.credit}>
              Desenvolvido por{" "}
              <a
                href="https://wa.me/5511933302691"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.creditLink}
              >
                Global Landing
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
