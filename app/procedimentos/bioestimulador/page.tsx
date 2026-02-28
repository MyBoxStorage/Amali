import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bioestimulador de Colágeno em São Paulo | Amali Estética Avançada",
  description: "Estimule a produção natural de colágeno e reverta o envelhecimento de dentro para fora. Sculptra, Radiesse e mais. 5 unidades em SP.",
};

const FAQ = [
  { q: "O bioestimulador de colágeno vale a pena em 2025?", a: "Sim. O bioestimulador é hoje um dos tratamentos mais procurados justamente por seus resultados progressivos e naturais. Ao contrário de preenchimentos imediatos, ele estimula o colágeno do próprio corpo, com resultados que duram de 18 a 24 meses." },
  { q: "Qual a diferença entre bioestimulador e preenchimento?", a: "O preenchimento atua mecanicamente, ocupando volume. O bioestimulador age biologicamente, estimulando as células da pele a produzirem colágeno. Os resultados são complementares, por isso frequentemente são usados juntos." },
  { q: "Em quanto tempo vejo o resultado?", a: "Os resultados são progressivos. Você começa a notar melhora na qualidade da pele em 4 a 8 semanas. O resultado completo aparece entre 3 e 6 meses após a aplicação." },
  { q: "Quantas sessões são necessárias?", a: "Em média, 1 a 3 sessões com intervalo de 4 a 6 semanas, dependendo do produto utilizado e do grau de tratamento necessário. Nossa especialista avalia individualmente." },
  { q: "O procedimento dói?", a: "O procedimento é realizado com anestesia local, tornando o desconforto mínimo. Pode haver leve inchaço e hematomas passageiros nos primeiros dias." },
  { q: "Para quem é indicado o bioestimulador?", a: "Para quem deseja melhorar a qualidade, firmeza e luminosidade da pele, prevenir ou tratar flacidez incipiente e reverter sinais do envelhecimento de forma gradual e natural." },
];

export default function BioestimuladorPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px" }}>
        <div className="container">
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginBottom: "1rem" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.6)" }}>Início</Link><span>/</span>
              <Link href="/procedimentos" style={{ color: "rgba(255,255,255,0.6)" }}>Procedimentos</Link><span>/</span>
              <span style={{ color: "white" }}>Bioestimulador</span>
            </div>
            <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Inovação 2025</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
              Bioestimulador — <em style={{ fontStyle: "italic", color: "var(--color-rose-gold)" }}>seu colágeno, renovado</em>
            </h1>
            <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, marginBottom: "2rem" }}>
              Estimule a produção natural de colágeno e reverta o envelhecimento de dentro para fora. Resultados progressivos, naturais e duradouros — com o que seu corpo já tem.
            </p>
            <Link href="/contato" className="btn btn--rose btn--lg">Quero estimular meu colágeno <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
            <div>
              <span className="section-header__eyebrow">Como funciona</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 600, lineHeight: 1.2, marginBottom: "1.5rem" }}>A ciência por trás da renovação</h2>
              <div className="divider divider--left" />
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>
                Os bioestimuladores (Sculptra, Radiesse, Ellansé) são substâncias que, ao serem injetadas na pele, ativam os fibroblastos — células responsáveis pela produção de colágeno e elastina.
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)" }}>
                O resultado não é imediato: é progressivo, natural e duradouro. A pele fica mais firme, luminosa e jovem porque é o seu próprio corpo produzindo o colágeno.
              </p>
            </div>
            <div style={{ background: "var(--color-off-white)", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--color-gray-light)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, marginBottom: "1.5rem" }}>Benefícios comprovados</h3>
              {["Firmeza e sustentação da pele", "Melhora de flacidez", "Luminosidade e textura", "Redução de rugas e sulcos", "Resultado que dura 18–24 meses", "Totalmente natural e progressivo"].map(item => (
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
            <h2 className="section-header__title">Tudo sobre Bioestimulador de Colágeno</h2>
            <div className="divider" />
          </div>
          <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 8 }}>
            {FAQ.map((item, i) => (
              <details key={i} style={{ background: "white", borderRadius: "var(--radius-md)", border: "1px solid var(--color-gray-light)", overflow: "hidden" }}>
                <summary style={{ padding: "1.25rem 1.5rem", cursor: "pointer", fontWeight: 600, fontSize: "1rem", listStyle: "none" }}>{item.q}</summary>
                <p style={{ padding: "1rem 1.5rem 1.25rem", fontSize: "0.95rem", color: "var(--color-text-light)", lineHeight: 1.8, borderTop: "1px solid var(--color-gray-light)" }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--primary">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Invista no seu colágeno</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Avaliação gratuita para descobrir o protocolo ideal para sua pele.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Agendar minha avaliação <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
