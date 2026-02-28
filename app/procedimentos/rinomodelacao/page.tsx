import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Rinomodelação Sem Cirurgia | Amali Estética Avançada", description: "Corrija e defina seu nariz sem cirurgia com rinomodelação. Resultados imediatos, sem anestesia geral. 5 unidades em SP." };

const FAQ = [
  { q: "Rinomodelação substitui a rinoplastia cirúrgica?", a: "Não necessariamente. São procedimentos complementares. A rinomodelação é ideal para correções sutis — pequenas curvaturas, depressões ou assimetrias. Casos mais complexos podem requerer cirurgia." },
  { q: "O resultado da rinomodelação é permanente?", a: "Não. O ácido hialurônico é absorvido pelo organismo em 12 a 18 meses. Isso é uma vantagem: caso você queira mudar, é possível. A manutenção é simples e com custo menor." },
  { q: "Dói fazer rinomodelação?", a: "Utilizamos anestesia tópica e o produto já contém lidocaína. O desconforto é mínimo — comparado a uma pitada leve. O procedimento dura cerca de 20–30 minutos." },
  { q: "Existe risco de reação alérgica?", a: "O ácido hialurônico é biocompatível com o organismo. Reações alérgicas são raríssimas. Nossa equipe realiza anamnese completa antes de qualquer procedimento." },
  { q: "Posso trabalhar no mesmo dia?", a: "Sim. Pode haver leve inchaço por 24–48h, mas a maioria das pacientes volta às atividades normais no mesmo dia." },
  { q: "Quem pode fazer rinomodelação?", a: "Qualquer pessoa acima de 18 anos que deseje ajustes estéticos não-cirúrgicos no nariz. A avaliação é essencial para determinar se o caso é indicado para o procedimento." },
];

export default function RinomodelacaoPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px" }}>
        <div className="container"><div style={{ maxWidth: 680 }}>
          <div style={{ display: "flex", gap: 8, fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginBottom: "1rem", alignItems: "center" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)" }}>Início</Link><span>/</span><Link href="/procedimentos" style={{ color: "rgba(255,255,255,0.6)" }}>Procedimentos</Link><span>/</span><span style={{ color: "white" }}>Rinomodelação</span>
          </div>
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Sem Cirurgia</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Rinomodelação — <em style={{ fontStyle: "italic", color: "var(--color-rose-gold)" }}>perfeição sem bisturi</em>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, marginBottom: "2rem" }}>Corrija e defina o nariz sem cirurgia com resultado imediato. Técnica minimamente invasiva, segura e com recuperação mínima.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Quero minha rinomodelação <ArrowRight size={18} /></Link>
        </div></div>
      </section>
      <section className="section section--white"><div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <div>
            <span className="section-header__eyebrow">O procedimento</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 600, lineHeight: 1.2, marginBottom: "1.5rem" }}>Nariz perfeito em 30 minutos</h2>
            <div className="divider divider--left" />
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>A rinomodelação utiliza ácido hialurônico para corrigir assimetrias, suavizar curvaturas, elevar a ponta e projetar a base nasal. O resultado é imediato e pode durar até 18 meses.</p>
          </div>
          <div style={{ background: "var(--color-off-white)", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--color-gray-light)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, marginBottom: "1.5rem" }}>O que corrigimos</h3>
            {["Dorso irregular (corcova)", "Ponta nasal caída", "Assimetrias laterais", "Nariz largo ou desproporcional", "Desvio de septo leve", "Falta de projeção"].map(item => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderBottom: "1px solid var(--color-gray-light)", fontSize: "0.9rem" }}>
                <CheckCircle size={16} color="var(--color-primary)" />{item}
              </div>
            ))}
          </div>
        </div>
      </div></section>
      <section className="section section--off-white"><div className="container">
        <div className="section-header"><span className="section-header__eyebrow">Dúvidas</span><h2 className="section-header__title">Tudo sobre Rinomodelação</h2><div className="divider" /></div>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {FAQ.map((item, i) => (
            <details key={i} style={{ background: "white", borderRadius: "var(--radius-md)", border: "1px solid var(--color-gray-light)", overflow: "hidden" }}>
              <summary style={{ padding: "1.25rem 1.5rem", cursor: "pointer", fontWeight: 600, fontSize: "1rem", listStyle: "none" }}>{item.q}</summary>
              <p style={{ padding: "1rem 1.5rem 1.25rem", fontSize: "0.95rem", color: "var(--color-text-light)", lineHeight: 1.8, borderTop: "1px solid var(--color-gray-light)" }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div></section>
      <section className="section section--primary"><div className="container" style={{ textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Seu nariz ideal sem cirurgia</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Agende sua avaliação gratuita e descubra o protocolo ideal.</p>
        <Link href="/contato" className="btn btn--rose btn--lg">Agendar avaliação gratuita <ArrowRight size={18} /></Link>
      </div></section>
    </>
  );
}
