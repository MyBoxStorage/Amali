import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Bioestimulador de colágeno: o que é e por que está em alta em 2025 | Blog Amali",
  description:
    "Entenda como o bioestimulador funciona, quais são os tipos disponíveis e por que cada vez mais pacientes estão escolhendo esse tratamento.",
};

const topicos = [
  {
    titulo: "O que é um bioestimulador de colágeno?",
    conteudo:
      "O bioestimulador é uma substância injetável que, ao ser aplicada na pele, estimula os fibroblastos — células responsáveis pela produção de colágeno — a trabalharem com mais intensidade. Diferente do preenchimento (que preenche volume imediatamente), o bioestimulador atua de dentro para fora, gerando resultados progressivos e mais naturais ao longo de semanas.",
  },
  {
    titulo: "Quais são os principais tipos disponíveis?",
    conteudo:
      "Os mais utilizados no Brasil são: Sculptra® (ácido poli-L-lático), que estimula a produção de colágeno I; Radiesse® (hidroxiapatita de cálcio), que além de estimular o colágeno proporciona sustentação imediata; e Ellansé® (policaprolactona). Cada substância tem indicações específicas, e a escolha deve ser feita pelo médico após avaliação individualizada.",
  },
  {
    titulo: "Quem pode fazer bioestimulador?",
    conteudo:
      "O tratamento é indicado para adultos que desejam recuperar o volume e a firmeza perdidos com o envelhecimento natural. É especialmente eficaz para quem apresenta flacidez cutânea moderada, perda de contorno facial e pele com aspecto 'cansado'. Gestantes, lactantes e pessoas com histórico de queloides devem evitar o procedimento.",
  },
  {
    titulo: "Quantas sessões são necessárias?",
    conteudo:
      "O protocolo padrão varia de 1 a 3 sessões com intervalo de 4 a 6 semanas entre elas, dependendo do grau de envelhecimento e da resposta individual de cada paciente. Os resultados aparecem gradualmente entre 4 e 12 semanas após cada sessão e podem durar de 18 meses a 2 anos ou mais.",
  },
  {
    titulo: "Como é a diferença em relação ao preenchimento?",
    conteudo:
      "Preenchimento (ácido hialurônico) → resultado imediato, volumização direta, reversível. Bioestimulador → resultado progressivo, regeneração do próprio colágeno, duração maior. Muitas pacientes combinam os dois tratamentos para resultados completos: o preenchimento para correção imediata e o bioestimulador para manutenção e firmeza a longo prazo.",
  },
  {
    titulo: "Quais cuidados tomar após a aplicação?",
    conteudo:
      "Nas primeiras 24h: evitar sol intenso, atividade física intensa, álcool e maquiagem no local. Nas primeiras 2 semanas: massagear a área conforme orientação médica (especialmente para Sculptra®, seguindo a regra 5-5-5: 5 massagens, 5 vezes ao dia, por 5 dias). Protetor solar é indispensável durante todo o período de tratamento.",
  },
];

export default function BioestimuladorBlogPage() {
  return (
    <>
      {/* HERO */}
      <section
        style={{
          background: "var(--gradient-hero)",
          paddingTop: "calc(var(--nav-height) + 64px)",
          paddingBottom: "64px",
        }}
      >
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ marginBottom: "1.25rem", display: "flex", gap: 12, alignItems: "center" }}>
            <Link href="/blog" style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.6)" }}>
              ← Blog
            </Link>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
            <span style={{ background: "rgba(196,154,108,0.2)", color: "var(--color-rose-gold)", fontSize: "0.72rem", fontWeight: 700, padding: "3px 12px", borderRadius: "9999px", letterSpacing: "0.08em" }}>
              Bioestimulador
            </span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "white",
              lineHeight: 1.2,
              marginBottom: "1rem",
            }}
          >
            Bioestimulador de colágeno: o que é e por que está em alta em 2025
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
            10 Jan 2025 · 5 min de leitura · Por Dra. Ana Beatriz Lima, especialista em preenchimento e bioestimuladores
          </p>
        </div>
      </section>

      {/* IMAGEM */}
      <div style={{ position: "relative", height: 420, maxWidth: 800, margin: "0 auto" }}>
        <Image
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=85&fit=crop"
          alt="Bioestimulador de colágeno"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* CONTENT */}
      <section className="section" style={{ background: "var(--color-off-white)" }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <p style={{ fontSize: "1.05rem", color: "var(--color-text-light)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            2025 consolidou o bioestimulador de colágeno como um dos procedimentos mais buscados nas clínicas de estética avançada. A tendência do "envelhecimento bonito" — que prioriza naturalidade, firmeza e saúde da pele em vez de volumes artificiais — impulsionou uma nova geração de pacientes a descobrir esse tratamento regenerativo.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
            {topicos.map((item, i) => (
              <div key={i}>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    color: "var(--color-text)",
                    marginBottom: "0.75rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      minWidth: 32,
                      height: 32,
                      background: "var(--gradient-hero)",
                      color: "white",
                      borderRadius: "50%",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.8rem",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  {item.titulo}
                </h2>
                <p style={{ fontSize: "0.95rem", color: "var(--color-text-light)", lineHeight: 1.8, paddingLeft: 44 }}>
                  {item.conteudo}
                </p>
                {i < topicos.length - 1 && (
                  <hr style={{ border: "none", borderTop: "1px solid var(--color-gray-light)", marginTop: "1.75rem" }} />
                )}
              </div>
            ))}
          </div>

          {/* DESTAQUE */}
          <div
            style={{
              background: "rgba(142,31,45,0.05)",
              border: "1px solid rgba(142,31,45,0.15)",
              borderRadius: "var(--radius-lg)",
              padding: "1.75rem",
              marginTop: "2.5rem",
            }}
          >
            <p style={{ fontSize: "1rem", fontWeight: 700, color: "var(--color-primary)", marginBottom: "0.5rem" }}>
              💡 Dica da especialista
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)", lineHeight: 1.75 }}>
              Combine bioestimulador com proteção solar diária de no mínimo FPS 50. O colágeno recém-produzido é mais sensível à fotodegradação. Essa combinação simples potencializa significativamente a durabilidade dos resultados.
            </p>
          </div>

          {/* CTA */}
          <div style={{ background: "var(--gradient-hero)", borderRadius: "var(--radius-lg)", padding: "2rem", marginTop: "2.5rem", textAlign: "center" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "white", marginBottom: "0.75rem" }}>
              Descubra se o bioestimulador é para você
            </h3>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              Nossas especialistas fazem uma avaliação completa da sua pele e indicam o protocolo ideal para o seu objetivo.
            </p>
            <Link href="/contato" className="btn btn--outline-white btn--lg">
              Agendar Avaliação Gratuita
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
