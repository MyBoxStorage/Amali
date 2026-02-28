import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Botox: 8 mitos e verdades | Blog Amali Estética Avançada",
  description:
    "O botox é o procedimento estético mais realizado no mundo, mas ainda cercado de dúvidas. Descubra o que é real e o que é exagero.",
};

const myths = [
  {
    mito: true,
    titulo: "Botox vicia e você fica dependente para sempre",
    conteudo:
      "Falso. O botox não cria dependência química de nenhuma espécie. O que acontece é que, após sentir os resultados, muitos pacientes optam por manter o procedimento — o que é uma escolha estética, não uma dependência. Se você parar, os músculos voltam ao funcionamento normal gradualmente.",
  },
  {
    mito: false,
    titulo: "Botox é aprovado pela ANVISA e amplamente estudado",
    conteudo:
      "Verdade. A toxina botulínica tem mais de 30 anos de estudos clínicos e é aprovada pela ANVISA, FDA (EUA) e outras agências regulatórias no mundo todo. É uma das substâncias mais estudadas na medicina estética, com histórico de segurança sólido quando aplicada por profissionais habilitados.",
  },
  {
    mito: true,
    titulo: "Botox deixa o rosto congelado e sem expressão",
    conteudo:
      "Falso — quando bem aplicado. O resultado travado que você vê em algumas fotos é geralmente fruto de excesso de produto ou técnica inadequada. Profissionais capacitados calculam com precisão a dose para relaxar os músculos alvo sem comprometer as expressões naturais do rosto.",
  },
  {
    mito: false,
    titulo: "O efeito dura de 4 a 6 meses em média",
    conteudo:
      "Verdade. A duração varia conforme o metabolismo de cada pessoa, a área tratada e a dose aplicada. Em geral, testa-se o efeito entre 4 e 6 meses. Áreas com maior movimentação (como testa e ao redor dos olhos) tendem a durar menos que áreas com menos atividade muscular.",
  },
  {
    mito: true,
    titulo: "Botox é só para mulheres acima dos 40",
    conteudo:
      "Falso. Homens representam uma parcela crescente dos pacientes de botox no Brasil, e a aplicação preventiva — a partir dos 25 anos — é cada vez mais comum. O tratamento preventivo reduz a formação de rugas ao longo do tempo, adiando marcas mais profundas.",
  },
  {
    mito: false,
    titulo: "A dor é mínima e o procedimento é rápido",
    conteudo:
      "Verdade. As agulhas usadas são ultrafinas e a aplicação dura de 15 a 30 minutos. A maioria dos pacientes descreve o desconforto como picadas leves. Em casos de maior sensibilidade, pode-se usar anestésico tópico antes da sessão.",
  },
  {
    mito: true,
    titulo: "Botox é perigoso e pode causar paralisia permanente",
    conteudo:
      "Falso quando realizado por profissional habilitado. A toxina botulínica age localmente e tem efeito temporário. Reações adversas graves são raríssimas e geralmente relacionadas a aplicações em contextos inadequados ou por profissionais sem qualificação. Sempre escolha uma clínica registrada e médico habilitado.",
  },
  {
    mito: false,
    titulo: "Botox também trata sudorese excessiva e bruxismo",
    conteudo:
      "Verdade. Além da estética facial, a toxina botulínica tem indicações médicas consolidadas: trata hiperidrose (sudorese excessiva nas axilas, mãos e pés), bruxismo (ranger de dentes, com masseterização), enxaqueca crônica e outros usos terapêuticos — todos com aprovação regulatória.",
  },
];

export default function BotoxMitosPage() {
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
            <Link
              href="/blog"
              style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 6 }}
            >
              ← Blog
            </Link>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
            <span style={{ background: "rgba(196,154,108,0.2)", color: "var(--color-rose-gold)", fontSize: "0.72rem", fontWeight: 700, padding: "3px 12px", borderRadius: "9999px", letterSpacing: "0.08em" }}>
              Botox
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
            Botox: 8 mitos e verdades que você precisa conhecer antes de fazer
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
            18 Jan 2025 · 6 min de leitura · Por Dra. Camila Ferreira, especialista em harmonização facial
          </p>
        </div>
      </section>

      {/* IMAGEM */}
      <div style={{ position: "relative", height: 420, maxWidth: 800, margin: "0 auto" }}>
        <Image
          src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=85&fit=crop"
          alt="Botox - mitos e verdades"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* CONTENT */}
      <section className="section" style={{ background: "var(--color-off-white)" }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <p style={{ fontSize: "1.05rem", color: "var(--color-text-light)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            O botox — nome popular para a toxina botulínica — é o procedimento estético não cirúrgico mais realizado no mundo há mais de uma década. No Brasil, somos um dos maiores mercados globais para o tratamento. Mesmo assim, mitos e desinformações continuam circulando. Vamos colocar os pontos nos "is".
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {myths.map((item, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem",
                  boxShadow: "var(--shadow-md)",
                  borderLeft: `5px solid ${item.mito ? "#e74c3c" : "#2ecc71"}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "0.75rem" }}>
                  <span
                    style={{
                      background: item.mito ? "rgba(231,76,60,0.1)" : "rgba(46,204,113,0.1)",
                      color: item.mito ? "#e74c3c" : "#27ae60",
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      padding: "3px 12px",
                      borderRadius: "9999px",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.mito ? "❌ MITO" : "✅ VERDADE"}
                  </span>
                  <span style={{ fontSize: "0.78rem", color: "var(--color-text-light)" }}>#{i + 1}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--color-text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                  {item.titulo}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)", lineHeight: 1.75 }}>
                  {item.conteudo}
                </p>
              </div>
            ))}
          </div>

          {/* CONCLUSÃO */}
          <div style={{ background: "var(--gradient-hero)", borderRadius: "var(--radius-lg)", padding: "2rem", marginTop: "2.5rem", textAlign: "center" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "white", marginBottom: "0.75rem" }}>
              Pronta para tirar suas dúvidas pessoalmente?
            </h3>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              Na Amali, cada paciente recebe uma avaliação individualizada antes de qualquer procedimento. Nossas especialistas esclarecem todas as suas dúvidas com transparência.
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
