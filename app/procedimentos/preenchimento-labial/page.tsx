import Link from "next/link";
import { ArrowRight, CheckCircle, ChevronDown } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preenchimento Labial em São Paulo | Amali Estética Avançada",
  description: "Lábios definidos, volumosos e naturais com ácido hialurônico. Especialistas em preenchimento labial em SP. Avaliação gratuita.",
};

const FAQ = [
  { q: "Preenchimento labial dói?", a: "O procedimento é realizado com anestesia tópica ou bloqueio anestésico, o que torna o desconforto mínimo. A maioria das pacientes relata uma sensação de pressão leve durante a aplicação." },
  { q: "Quanto tempo dura o preenchimento labial?", a: "O ácido hialurônico dura em média de 6 a 12 meses nos lábios, que são uma área de movimento constante. Após esse período, o produto é metabolizado naturalmente pelo organismo." },
  { q: "O resultado fica natural?", a: "Sim, quando realizado por especialistas qualificados. Nossa filosofia é sempre respeitar a harmonia do rosto e a proporção natural dos lábios de cada paciente." },
  { q: "Posso voltar às atividades normais depois?", a: "Sim. Pode haver inchaço e hematomas leves nas primeiras 48–72h, mas a maioria das pacientes retorna às atividades no mesmo dia." },
  { q: "O preenchimento pode ser desfeito?", a: "Sim. Uma das grandes vantagens do ácido hialurônico é a possibilidade de dissolução com hialuronidase, caso o resultado não seja o esperado." },
  { q: "Qual a diferença entre volume e definição labial?", a: "Volume aumenta o tamanho dos lábios. Definição melhora o contorno, o arco do cupido e o filtro labial. Na maioria dos casos, combinamos as duas técnicas para um resultado harmonioso." },
];

export default function PreenchimentoLabialPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px" }}>
        <div className="container">
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginBottom: "1rem" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.6)" }}>Início</Link>
              <span>/</span>
              <Link href="/procedimentos" style={{ color: "rgba(255,255,255,0.6)" }}>Procedimentos</Link>
              <span>/</span>
              <span style={{ color: "white" }}>Preenchimento Labial</span>
            </div>
            <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Tendência 2025</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
              Preenchimento Labial — <em style={{ fontStyle: "italic", color: "var(--color-rose-gold)" }}>beleza que você sente</em>
            </h1>
            <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, marginBottom: "2rem" }}>
              Lábios mais volumosos, definidos e sensuais com resultados absolutamente naturais. Usamos ácido hialurônico de alta qualidade para realçar sua beleza única.
            </p>
            <Link href="/contato" className="btn btn--rose btn--lg">
              Quero meu preenchimento labial <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
            <div>
              <span className="section-header__eyebrow">O procedimento</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 600, lineHeight: 1.2, marginBottom: "1.5rem", color: "var(--color-text)" }}>
                Ácido hialurônico: volume com precisão cirúrgica
              </h2>
              <div className="divider divider--left" />
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>
                O ácido hialurônico é uma substância naturalmente presente no organismo que, quando injetado nos lábios, proporciona volume, definição e hidratação imediatos.
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)" }}>
                Na Amali, cada caso é avaliado individualmente. Consideramos a proporção áurea, a estrutura óssea e os desejos da paciente para criar um resultado sob medida.
              </p>
            </div>
            <div style={{ background: "var(--color-off-white)", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--color-gray-light)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, marginBottom: "1.5rem", color: "var(--color-text)" }}>O que tratamos</h3>
              {["Volume e projeção dos lábios", "Definição do arco do cupido", "Correção de assimetrias", "Definição do filtro labial", "Hidratação profunda", "Redução de rugas periorais"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderBottom: "1px solid var(--color-gray-light)", fontSize: "0.9rem" }}>
                  <CheckCircle size={16} color="var(--color-primary)" />{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--off-white">
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Dúvidas frequentes</span>
            <h2 className="section-header__title">Tudo sobre Preenchimento Labial</h2>
            <div className="divider" />
          </div>
          <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 8 }}>
            {FAQ.map((item, i) => (
              <details key={i} style={{ background: "white", borderRadius: "var(--radius-md)", border: "1px solid var(--color-gray-light)", overflow: "hidden" }}>
                <summary style={{ padding: "1.25rem 1.5rem", cursor: "pointer", fontWeight: 600, fontSize: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", listStyle: "none" }}>
                  {item.q}
                </summary>
                <p style={{ padding: "1rem 1.5rem 1.25rem", fontSize: "0.95rem", color: "var(--color-text-light)", lineHeight: 1.8, borderTop: "1px solid var(--color-gray-light)" }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--primary">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Pronta para lábios dos seus sonhos?</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Agende sua avaliação gratuita e descubra o protocolo ideal para você.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Quero meu preenchimento labial <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
