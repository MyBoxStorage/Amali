import Link from "next/link";
import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nossas Unidades | Amali Estética Avançada",
  description: "5 unidades da Amali em São Paulo: Guarulhos, Artur Alvim, Barra Funda, Praça da Árvore e Santana. Encontre a mais próxima de você.",
};

const UNITS = [
  { name: "Guarulhos", address: "Av. Salgado Filho, 1913, sala 4", city: "Guarulhos – SP", hours: "Seg–Sex 9h–19h | Sáb 9h–14h", phone: "(11) 93330-2691", whatsapp: "5511933302691", maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.3!2d-46.53!3d-23.46!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDI3JzM2LjAiUyA0NsKwMzEnNDguMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890", mapSrc: "https://maps.google.com/maps?q=Av.+Salgado+Filho,+1913,+Guarulhos,+SP&output=embed" },
  { name: "Artur Alvim", address: "Rua Dr. Campos Moura, 162, sala 4", city: "São Paulo – SP", hours: "Seg–Sex 9h–19h | Sáb 9h–14h", phone: "(11) 93330-2691", whatsapp: "5511933302691", mapSrc: "https://maps.google.com/maps?q=Rua+Dr.+Campos+Moura,+162,+Artur+Alvim,+São+Paulo,+SP&output=embed" },
  { name: "Barra Funda", address: "Rua Dr. Alfredo De Castro, 200, conj 1707", city: "São Paulo – SP", hours: "Seg–Sex 9h–19h | Sáb 9h–14h", phone: "(11) 93330-2691", whatsapp: "5511933302691", mapSrc: "https://maps.google.com/maps?q=Rua+Dr.+Alfredo+De+Castro,+200,+Barra+Funda,+São+Paulo,+SP&output=embed" },
  { name: "Praça da Árvore", address: "Av. Jabaquara, 891, sala 11", city: "São Paulo – SP", hours: "Seg–Sex 9h–19h | Sáb 9h–14h", phone: "(11) 93330-2691", whatsapp: "5511933302691", mapSrc: "https://maps.google.com/maps?q=Av.+Jabaquara,+891,+São+Paulo,+SP&output=embed" },
  { name: "Santana", address: "Rua Duarte Azevedo, 431, sala 41", city: "São Paulo – SP", hours: "Seg–Sex 9h–19h | Sáb 9h–14h", phone: "(11) 93330-2691", whatsapp: "5511933302691", mapSrc: "https://maps.google.com/maps?q=Rua+Duarte+Azevedo,+431,+Santana,+São+Paulo,+SP&output=embed" },
];

const MSG = encodeURIComponent("Olá! Gostaria de agendar uma avaliação gratuita na Amali.");

export default function UnidadesPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px", textAlign: "center" }}>
        <div className="container">
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>5 Unidades em SP</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,5vw,4rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>Estamos perto de você</h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>5 unidades estrategicamente localizadas em São Paulo para que sua transformação seja sempre conveniente.</p>
        </div>
      </section>

      <section className="section section--off-white">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
            {UNITS.map((unit, i) => (
              <div key={unit.name} id={unit.name.toLowerCase().replace(/ /g, "-")} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start", background: "white", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
                <div style={{ padding: "2.5rem" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--color-off-white)", padding: "6px 16px", borderRadius: 999, marginBottom: "1.5rem" }}>
                    <MapPin size={14} color="var(--color-primary)" />
                    <span style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-primary)" }}>Unidade {i + 1} de 5</span>
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 600, color: "var(--color-text)", marginBottom: "1.5rem" }}>Amali {unit.name}</h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.95rem", color: "var(--color-text-light)" }}>
                      <MapPin size={16} color="var(--color-rose-gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div><div style={{ color: "var(--color-text)", fontWeight: 500 }}>{unit.address}</div><div>{unit.city}</div></div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.95rem", color: "var(--color-text-light)" }}>
                      <Clock size={16} color="var(--color-rose-gold)" />
                      <span>{unit.hours}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.95rem", color: "var(--color-text-light)" }}>
                      <Phone size={16} color="var(--color-rose-gold)" />
                      <span>{unit.phone}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <a href={`https://wa.me/${unit.whatsapp}?text=${MSG}`} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                      Agendar nesta unidade
                    </a>
                    <a href={`https://maps.google.com/?q=${encodeURIComponent(unit.address + ", " + unit.city)}`} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                      <MapPin size={16} /> Ver no Maps
                    </a>
                  </div>
                </div>
                <div style={{ height: 420 }}>
                  <iframe
                    src={unit.mapSrc}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Mapa Amali ${unit.name}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--primary" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Escolha sua unidade e agende agora</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Avaliação gratuita em qualquer uma das nossas 5 unidades.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Agendar Avaliação Gratuita <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
