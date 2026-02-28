import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Heart, Shield, Star } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a Amali | Estética Avançada com 25+ Anos de Experiência",
  description: "Conheça a história da Amali Estética Avançada, nossa missão, valores e o Método Amali 360°. Referência em harmonização facial em São Paulo.",
};

const TEAM = [
  { name: "Dra. Camila Ferreira", role: "Harmonização Facial & Botox", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&fit=crop&facepad=3" },
  { name: "Dra. Ana Beatriz Lima", role: "Preenchimento & Bioestimulador", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&fit=crop&facepad=3" },
  { name: "Dra. Patrícia Souza", role: "Rinomodelação & Protocolo Facial", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&fit=crop&facepad=3" },
  { name: "Dra. Juliana Moraes", role: "Estética Corporal & Lipoenzimática", img: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80&fit=crop&facepad=3" },
];

const VALUES = [
  { icon: <Shield size={28} />, title: "Segurança acima de tudo", desc: "Cada procedimento segue protocolos rigorosos de segurança clínica, com produtos certificados e profissionais habilitados." },
  { icon: <Heart size={28} />, title: "Cuidado humanizado", desc: "Cada paciente é única. Escutamos, avaliamos e criamos protocolos personalizados com respeito e empatia." },
  { icon: <Star size={28} />, title: "Excelência técnica", desc: "Nossos especialistas se atualizam constantemente nas mais avançadas técnicas de harmonização facial e estética." },
  { icon: <Award size={28} />, title: "Resultado com naturalidade", desc: "Nossa filosofia é realçar a beleza natural de cada paciente, nunca criar padrões artificiais ou exagerados." },
];

export default function SobrePage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px" }}>
        <div className="container">
          <div style={{ maxWidth: 700 }}>
            <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Nossa História</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,5vw,4rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
              25 anos construindo <em style={{ fontStyle: "italic", color: "var(--color-rose-gold)" }}>confiança</em>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7 }}>A Amali nasceu da crença de que toda mulher merece se sentir bonita e segura. Com mais de 25 anos de história e 5 unidades em São Paulo, nos tornamos referência em harmonização facial com resultado real.</p>
          </div>
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="section section--white">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            <div style={{ position: "relative", height: 500, borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
              <Image src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=85&fit=crop" alt="Clínica Amali" fill style={{ objectFit: "cover" }} sizes="50vw" />
              <div style={{ position: "absolute", bottom: 24, left: 24, right: 24, background: "rgba(142,31,45,0.92)", backdropFilter: "blur(8px)", borderRadius: "var(--radius-md)", padding: "1.25rem 1.5rem" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, color: "var(--color-rose-gold)" }}>+25 anos</div>
                <div style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.85)" }}>de excelência em estética avançada</div>
              </div>
            </div>
            <div>
              <span className="section-header__eyebrow">Quem somos</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 600, lineHeight: 1.2, marginBottom: "1.5rem", color: "var(--color-text)" }}>Da primeira clínica à rede referência em SP</h2>
              <div className="divider divider--left" />
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>
                A Amali nasceu há mais de 25 anos com uma missão clara: democratizar a estética avançada sem abrir mão da segurança e da qualidade. Começamos com uma única clínica e o compromisso de transformar vidas com respeito e técnica.
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>
                Com o passar dos anos, ampliamos nossa presença para 5 unidades estrategicamente localizadas em São Paulo, levando os mais modernos protocolos de harmonização facial para perto de cada paciente.
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)" }}>
                Hoje, somos reconhecidas por um modelo único de atendimento: o <strong style={{ color: "var(--color-primary)" }}>Método Amali 360°</strong> — uma abordagem completa que avalia cada rosto em sua individualidade para entregar resultados que encantam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTODO AMALI 360° */}
      <section className="section section--off-white">
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Nosso diferencial</span>
            <h2 className="section-header__title">O Método Amali 360°</h2>
            <div className="divider" />
            <p className="section-header__subtitle">Uma abordagem exclusiva que analisa cada rosto em sua totalidade — proporções, simetria, volume e identidade — para criar protocolos verdadeiramente personalizados.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-xl)" }}>
            {[
              { n: "01", title: "Avaliação 360°", desc: "Análise completa das proporções faciais, simetria e volumes utilizando técnicas de mapeamento avançado." },
              { n: "02", title: "Protocolo Exclusivo", desc: "Montagem de um plano de tratamento único, combinando as técnicas mais indicadas para cada rosto." },
              { n: "03", title: "Execução Precisa", desc: "Aplicação com técnica refinada, produtos de alta qualidade e segurança clínica em cada etapa." },
              { n: "04", title: "Resultado Natural", desc: "O objetivo é sempre realçar a beleza natural, nunca criar um padrão artificial ou exagerado." },
            ].map(s => (
              <div key={s.n} style={{ textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--color-primary)", color: "white", fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", border: "3px solid var(--color-rose-gold)", boxShadow: "var(--shadow-primary)" }}>{s.n}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, color: "var(--color-text)", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--color-text-light)", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Nossos valores</span>
            <h2 className="section-header__title">O que nos guia todos os dias</h2>
            <div className="divider" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "var(--space-xl)" }}>
            {VALUES.map((v, i) => (
              <div key={i} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", padding: "2rem", background: "var(--color-off-white)", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-gray-light)" }}>
                <div style={{ width: 56, height: 56, borderRadius: "var(--radius-md)", background: "rgba(142,31,45,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-primary)", flexShrink: 0 }}>{v.icon}</div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--color-text)" }}>{v.title}</h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)", lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section className="section section--off-white">
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Nossa equipe</span>
            <h2 className="section-header__title">Especialistas dedicadas à sua transformação</h2>
            <div className="divider" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-xl)" }}>
            {TEAM.map(m => (
              <div key={m.name} style={{ background: "white", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)", transition: "transform 0.25s ease", textAlign: "center" }}>
                <div style={{ position: "relative", height: 280 }}>
                  <Image src={m.img} alt={m.name} fill style={{ objectFit: "cover", objectPosition: "top" }} sizes="25vw" />
                </div>
                <div style={{ padding: "1.25rem" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, color: "var(--color-text)", marginBottom: "0.25rem" }}>{m.name}</h3>
                  <p style={{ fontSize: "0.82rem", color: "var(--color-rose-gold)", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--primary" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Faça parte da história da Amali</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Agende sua avaliação gratuita e comece sua transformação.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Agendar Avaliação Gratuita <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
