import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Guia completo de harmonização facial | Blog Amali Estética Avançada",
  description:
    "Do conceito à aplicação: um guia detalhado sobre harmonização facial, quais procedimentos são usados, resultados esperados e cuidados pós-procedimento.",
};

const secoes = [
  {
    titulo: "O que é harmonização facial?",
    conteudo:
      "Harmonização facial é um conjunto de procedimentos estéticos minimamente invasivos que busca equilibrar e proporcionar os traços do rosto. Não se trata de mudar a aparência de forma radical, mas de realçar as características naturais de cada pessoa, respeitando sua identidade e individualidade. O objetivo é que o resultado seja bonito — mas que ninguém consiga identificar exatamente o que foi feito.",
  },
  {
    titulo: "Quais procedimentos fazem parte da harmonização?",
    conteudo:
      "A harmonização pode incluir: toxina botulínica (suavização de rugas e linhas de expressão), preenchimento com ácido hialurônico (lábios, maçãs do rosto, olheiras, queixo, mandíbula), bioestimuladores de colágeno (firmeza e rejuvenescimento), rinomodelação (correção do nariz sem cirurgia), bichectomia química e lipo enzimática facial. O conjunto de procedimentos é personalizado para cada rosto.",
  },
  {
    titulo: "Como é feita a avaliação antes do procedimento?",
    conteudo:
      "Antes de qualquer aplicação, a especialista realiza uma análise completa do seu rosto: proporções, volumes, assimetrias naturais e o que você deseja melhorar. São avaliadas a estrutura óssea, musculatura, espessura da pele e expectativas do paciente. Fotografias de diferentes ângulos são tiradas para comparação pós-procedimento. Apenas depois dessa análise é desenhado um protocolo personalizado.",
  },
  {
    titulo: "Quanto tempo dura o resultado?",
    conteudo:
      "Depende dos procedimentos realizados. O botox dura em média 4 a 6 meses. O preenchimento com ácido hialurônico, de 12 a 18 meses. Os bioestimuladores têm efeito de 18 meses a 2 anos. Como a harmonização combina diferentes tratamentos, cada parte do protocolo tem sua própria durabilidade, e a manutenção costuma ser mais simples que o tratamento inicial.",
  },
  {
    titulo: "É segura? Quais são os riscos?",
    conteudo:
      "Quando realizada por médico habilitado, em ambiente adequado e com produtos regularizados pela ANVISA, a harmonização facial tem excelente histórico de segurança. Os riscos existem, como em qualquer procedimento médico, mas são minimizados com a escolha correta do profissional. Evite ofertas com preços muito abaixo do mercado ou aplicações em locais não regulamentados.",
  },
  {
    titulo: "Quais cuidados tomar após a harmonização?",
    conteudo:
      "Nas primeiras 24-48h: evitar atividade física intensa, exposição solar direta, sauna, piscina, álcool e maquiagem pesada na área tratada. Evitar massagens nos locais com preenchimento por pelo menos 2 semanas. Usar protetor solar FPS 50 diariamente. Dormir com a cabeça elevada nas primeiras noites. Seguir todas as orientações específicas da sua médica.",
  },
  {
    titulo: "Harmonização facial tem resultado imediato?",
    conteudo:
      "Depende do procedimento. O preenchimento com ácido hialurônico tem resultado imediato — embora o resultado final apareça após a resolução do edema, entre 7 e 14 dias. O botox leva de 7 a 14 dias para fazer efeito completo. Os bioestimuladores de colágeno são progressivos, com resultados visíveis em 4 a 12 semanas. É comum haver leve inchaço e hematomas nos primeiros dias.",
  },
];

export default function HarmonizacaoGuiaPage() {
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
              Harmonização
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
            Guia completo de harmonização facial: tudo o que você precisa saber
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
            3 Jan 2025 · 8 min de leitura · Por Dra. Camila Ferreira, especialista em harmonização facial
          </p>
        </div>
      </section>

      {/* IMAGEM */}
      <div style={{ position: "relative", height: 420, maxWidth: 800, margin: "0 auto" }}>
        <Image
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200&q=85&fit=crop"
          alt="Guia de harmonização facial"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* CONTENT */}
      <section className="section" style={{ background: "var(--color-off-white)" }}>
        <div className="container" style={{ maxWidth: 800 }}>

          {/* ÍNDICE */}
          <div
            style={{
              background: "white",
              border: "1px solid var(--color-gray-light)",
              borderRadius: "var(--radius-lg)",
              padding: "1.5rem",
              marginBottom: "2.5rem",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-text-light)", marginBottom: "0.75rem" }}>
              Neste guia
            </p>
            {secoes.map((s, i) => (
              <p key={i} style={{ fontSize: "0.875rem", color: "var(--color-primary)", lineHeight: 1.8 }}>
                {i + 1}. {s.titulo}
              </p>
            ))}
          </div>

          <p style={{ fontSize: "1.05rem", color: "var(--color-text-light)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            A harmonização facial é o tema mais pesquisado no universo da estética avançada no Brasil — e com razão. Com avanços nas técnicas e produtos, hoje é possível transformar a aparência de forma segura, natural e com downtime mínimo. Este guia reúne tudo o que você precisa saber antes de marcar sua avaliação.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}>
            {secoes.map((item, i) => (
              <div key={i}>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "var(--color-text)",
                    marginBottom: "0.75rem",
                    paddingBottom: "0.5rem",
                    borderBottom: "2px solid var(--color-rose-gold)",
                    display: "inline-block",
                  }}
                >
                  {i + 1}. {item.titulo}
                </h2>
                <p style={{ fontSize: "0.95rem", color: "var(--color-text-light)", lineHeight: 1.8 }}>
                  {item.conteudo}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ background: "var(--gradient-hero)", borderRadius: "var(--radius-lg)", padding: "2rem", marginTop: "3rem", textAlign: "center" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "white", marginBottom: "0.75rem" }}>
              Pronta para começar sua harmonização?
            </h3>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              Agende uma avaliação gratuita e descubra o protocolo ideal para o seu rosto com as especialistas da Amali.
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
