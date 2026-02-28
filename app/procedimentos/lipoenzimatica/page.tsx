import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Lipoenzimática | Amali Estética Avançada", description: "Reduza gordura localizada com enzimas de forma segura e eficaz. Sem cirurgia. 5 unidades em SP." };

const FAQ = [
  { q: "O que é lipoenzimática?", a: "É um tratamento que utiliza enzimas (fosfodiesterase, lecitina e outros ativos) injetadas diretamente na área com gordura localizada para dissolver as células de gordura, que são eliminadas naturalmente pelo organismo." },
  { q: "Quanto tempo dura o tratamento?", a: "Em média, 4 a 8 sessões com intervalo de 15 a 21 dias. O número de sessões depende da área tratada e do volume de gordura localizada." },
  { q: "Os resultados são permanentes?", a: "As células de gordura destruídas não se regeneram. Porém, sem hábitos saudáveis, novas células podem se desenvolver. Manutenção alimentar e exercício potencializam e prolongam os resultados." },
  { q: "Dói fazer lipoenzimática?", a: "O procedimento causa leve desconforto durante a injeção e ardência passageira após. Utilizamos anestesia tópica para minimizar o desconforto. A recuperação é rápida." },
  { q: "Quais áreas podem ser tratadas?", a: "Abdômen, flancos, coxas, joelhos, papada, braços e costas. A avaliação individual determina as áreas e o protocolo mais adequado para cada caso." },
  { q: "Lipoenzimática substitui lipoaspiração?", a: "Para casos leves a moderados de gordura localizada, pode ser uma excelente alternativa. Para casos mais extensos, pode complementar ou ser indicada após a cirurgia para refinamento." },
];

export default function LipoenzimaticaPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px" }}>
        <div className="container"><div style={{ maxWidth: 680 }}>
          <div style={{ display: "flex", gap: 8, fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginBottom: "1rem", alignItems: "center" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)" }}>Início</Link><span>/</span><Link href="/procedimentos" style={{ color: "rgba(255,255,255,0.6)" }}>Procedimentos</Link><span>/</span><span style={{ color: "white" }}>Lipoenzimática</span>
          </div>
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Corporal</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Lipoenzimática — <em style={{ fontStyle: "italic", color: "var(--color-rose-gold)" }}>elimine sem cirurgia</em>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, marginBottom: "2rem" }}>Reduza gordura localizada de forma segura e eficaz com enzimas que dissolvem as células de gordura naturalmente, sem bisturi e sem downtime.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Quero eliminar gordura localizada <ArrowRight size={18} /></Link>
        </div></div>
      </section>
      <section className="section section--white"><div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <div>
            <span className="section-header__eyebrow">O tratamento</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 600, lineHeight: 1.2, marginBottom: "1.5rem" }}>A ciência dissolvendo gordura</h2>
            <div className="divider divider--left" />
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>As enzimas são injetadas diretamente na área com gordura localizada. Elas agem na membrana das células de gordura, promovendo sua dissolução. O material é então drenado pelo sistema linfático.</p>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)" }}>O protocolo completo inclui massagem linfática para potencializar o resultado e reduzir o edema pós-procedimento.</p>
          </div>
          <div style={{ background: "var(--color-off-white)", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--color-gray-light)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, marginBottom: "1.5rem" }}>Áreas tratadas</h3>
            {["Abdômen e flancos", "Coxas e joelhos", "Braços (flacidez e gordura)", "Papada dupla", "Costas (pneuzinho)", "Culote"].map(item => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderBottom: "1px solid var(--color-gray-light)", fontSize: "0.9rem" }}>
                <CheckCircle size={16} color="var(--color-primary)" />{item}
              </div>
            ))}
          </div>
        </div>
      </div></section>
      <section className="section section--off-white"><div className="container">
        <div className="section-header"><span className="section-header__eyebrow">Dúvidas</span><h2 className="section-header__title">Tudo sobre Lipoenzimática</h2><div className="divider" /></div>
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
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Dê adeus à gordura localizada</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Avaliação gratuita para montar seu protocolo corporal ideal.</p>
        <Link href="/contato" className="btn btn--rose btn--lg">Agendar minha avaliação <ArrowRight size={18} /></Link>
      </div></section>
    </>
  );
}
