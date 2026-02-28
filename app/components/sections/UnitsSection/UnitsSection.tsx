import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import styles from "./UnitsSection.module.css";

const UNITS = [
  {
    name: "Guarulhos",
    address: "Av. Salgado Filho, 1913, sala 4",
    hours: "Seg–Sex 9h–19h | Sáb 9h–14h",
    phone: "+55 11 93330-2691",
    whatsapp: "5511933302691",
    maps: "https://maps.google.com/?q=Av.+Salgado+Filho,+1913,+Guarulhos",
  },
  {
    name: "Artur Alvim",
    address: "Rua Dr. Campos Moura, 162, sala 4",
    hours: "Seg–Sex 9h–19h | Sáb 9h–14h",
    phone: "+55 11 93330-2691",
    whatsapp: "5511933302691",
    maps: "https://maps.google.com/?q=Rua+Dr+Campos+Moura,+162,+São+Paulo",
  },
  {
    name: "Barra Funda",
    address: "Rua Dr. Alfredo De Castro, 200, conj 1707",
    hours: "Seg–Sex 9h–19h | Sáb 9h–14h",
    phone: "+55 11 93330-2691",
    whatsapp: "5511933302691",
    maps: "https://maps.google.com/?q=Rua+Dr.+Alfredo+De+Castro,+200,+Barra+Funda,+São+Paulo",
  },
  {
    name: "Praça da Árvore",
    address: "Av. Jabaquara, 891, sala 11",
    hours: "Seg–Sex 9h–19h | Sáb 9h–14h",
    phone: "+55 11 93330-2691",
    whatsapp: "5511933302691",
    maps: "https://maps.google.com/?q=Av.+Jabaquara,+891,+São+Paulo",
  },
  {
    name: "Santana",
    address: "Rua Duarte Azevedo, 431, sala 41",
    hours: "Seg–Sex 9h–19h | Sáb 9h–14h",
    phone: "+55 11 93330-2691",
    whatsapp: "5511933302691",
    maps: "https://maps.google.com/?q=Rua+Duarte+Azevedo,+431,+Santana,+São+Paulo",
  },
];

const MSG = encodeURIComponent("Olá! Gostaria de agendar uma avaliação gratuita na Amali.");

export default function UnitsSection() {
  return (
    <section className={`section section--off-white ${styles.section}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-header__eyebrow">Nossas Unidades</span>
          <h2 className="section-header__title">
            Estamos perto de <em style={{ fontStyle: "italic", color: "var(--color-primary)" }}>você</em>
          </h2>
          <div className="divider" />
          <p className="section-header__subtitle">
            5 unidades estrategicamente localizadas em São Paulo para que sua transformação
            seja sempre conveniente.
          </p>
        </div>

        <div className={styles.grid}>
          {UNITS.map((unit) => (
            <div key={unit.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.pin}>
                  <MapPin size={18} />
                </div>
                <h3 className={styles.cardName}>Amali {unit.name}</h3>
              </div>

              <div className={styles.info}>
                <div className={styles.infoItem}>
                  <MapPin size={14} />
                  <span>{unit.address}</span>
                </div>
                <div className={styles.infoItem}>
                  <Clock size={14} />
                  <span>{unit.hours}</span>
                </div>
              </div>

              <div className={styles.actions}>
                <a
                  href={`https://wa.me/${unit.whatsapp}?text=${MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
                <a
                  href={unit.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapsBtn}
                >
                  Ver no mapa
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="/unidades" className="btn btn--primary">
            Ver detalhes de todas as unidades
          </Link>
        </div>
      </div>
    </section>
  );
}
