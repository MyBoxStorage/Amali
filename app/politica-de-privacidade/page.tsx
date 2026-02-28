import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Amali Estética Avançada",
  description:
    "Entenda como a Amali Estética Avançada coleta, utiliza e protege seus dados pessoais em conformidade com a LGPD.",
};

const secoes = [
  {
    titulo: "1. Quem somos",
    conteudo:
      "A Amali Estética Avançada é uma rede de clínicas especializadas em procedimentos estéticos minimamente invasivos, com unidades em Guarulhos, Artur Alvim, Barra Funda, Praça da Árvore e Santana. Para dúvidas sobre privacidade, entre em contato pelo e-mail: privacidade@amaliestetica.com.br",
  },
  {
    titulo: "2. Quais dados coletamos",
    conteudo:
      "Coletamos dados que você nos fornece diretamente: nome completo, número de telefone (WhatsApp), endereço de e-mail, unidade de preferência e procedimento de interesse. Ao navegar no site, também podemos coletar dados de navegação como endereço IP, tipo de navegador e páginas visitadas, por meio de cookies e ferramentas de análise.",
  },
  {
    titulo: "3. Para que usamos seus dados",
    conteudo:
      "Utilizamos seus dados para: entrar em contato para agendamento e confirmação de consultas; enviar informações sobre procedimentos, novidades e promoções (com sua autorização); melhorar nossos serviços e o site; e cumprir obrigações legais. Não vendemos, alugamos ou compartilhamos seus dados com terceiros para fins comerciais.",
  },
  {
    titulo: "4. Base legal para o tratamento (LGPD)",
    conteudo:
      "Tratamos seus dados pessoais com base nas seguintes hipóteses previstas na Lei Geral de Proteção de Dados (Lei nº 13.709/2018): consentimento do titular (art. 7º, I), execução de contrato ou procedimentos preliminares (art. 7º, V) e legítimo interesse da Amali para comunicação e melhoria dos serviços (art. 7º, IX).",
  },
  {
    titulo: "5. Compartilhamento de dados",
    conteudo:
      "Seus dados poderão ser compartilhados com: ferramentas de comunicação (como WhatsApp Business e e-mail marketing) para viabilizar o contato; plataformas de agendamento de consultas; e autoridades competentes quando exigido por lei. Todos os terceiros envolvidos seguem padrões compatíveis de proteção de dados.",
  },
  {
    titulo: "6. Por quanto tempo armazenamos seus dados",
    conteudo:
      "Mantemos seus dados pelo tempo necessário para prestar os serviços solicitados e cumprir obrigações legais. Dados de prontuários médicos são mantidos pelo prazo legal exigido pelo CFM (Conselho Federal de Medicina). Você pode solicitar a exclusão dos seus dados a qualquer momento, ressalvadas as hipóteses de retenção obrigatória.",
  },
  {
    titulo: "7. Seus direitos como titular",
    conteudo:
      "Nos termos da LGPD, você tem direito a: confirmar a existência de tratamento dos seus dados; acessar seus dados; corrigir dados incompletos ou desatualizados; solicitar a anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade dos dados; revogar o consentimento; e opor-se ao tratamento. Para exercer esses direitos, entre em contato pelo e-mail privacidade@amaliestetica.com.br.",
  },
  {
    titulo: "8. Cookies",
    conteudo:
      "Nosso site utiliza cookies para melhorar a experiência de navegação, analisar o tráfego e personalizar o conteúdo. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar o funcionamento de algumas funcionalidades do site. Continuaremos aprimorando nossa política de cookies conforme a evolução das regulamentações.",
  },
  {
    titulo: "9. Segurança dos dados",
    conteudo:
      "Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acesso não autorizado, perda, destruição ou alteração. Isso inclui controle de acesso, criptografia de dados sensíveis e treinamento da equipe. Porém, nenhum sistema é 100% seguro, e em caso de incidente notificaremos os titulares e a ANPD conforme exigido pela lei.",
  },
  {
    titulo: "10. Alterações nesta política",
    conteudo:
      "Esta Política de Privacidade pode ser atualizada periodicamente para refletir mudanças em nossos serviços ou na legislação aplicável. Comunicaremos alterações relevantes pelo site ou por e-mail. Recomendamos a revisão periódica deste documento. A última atualização foi realizada em janeiro de 2025.",
  },
];

export default function PrivacidadePage() {
  return (
    <>
      {/* HERO */}
      <section
        style={{
          background: "var(--gradient-hero)",
          paddingTop: "calc(var(--nav-height) + 64px)",
          paddingBottom: "64px",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "white",
              marginBottom: "1rem",
            }}
          >
            Política de Privacidade
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem" }}>
            Última atualização: Janeiro de 2025
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section" style={{ background: "var(--color-off-white)" }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--color-text-light)",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
              background: "white",
              padding: "1.5rem",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--color-gray-light)",
              borderLeft: "5px solid var(--color-rose-gold)",
            }}
          >
            A Amali Estética Avançada está comprometida com a proteção dos seus dados pessoais e com o respeito à sua privacidade. Esta Política de Privacidade explica como coletamos, utilizamos, armazenamos e protegemos suas informações, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {secoes.map((s, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem",
                  boxShadow: "var(--shadow-sm)",
                  border: "1px solid var(--color-gray-light)",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: "var(--color-text)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {s.titulo}
                </h2>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)", lineHeight: 1.8 }}>
                  {s.conteudo}
                </p>
              </div>
            ))}
          </div>

          {/* CONTATO */}
          <div
            style={{
              marginTop: "2.5rem",
              padding: "1.75rem",
              background: "rgba(142,31,45,0.05)",
              border: "1px solid rgba(142,31,45,0.15)",
              borderRadius: "var(--radius-lg)",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "0.95rem", color: "var(--color-text)", lineHeight: 1.7, marginBottom: "1rem" }}>
              Dúvidas sobre privacidade? Entre em contato com nossa equipe.
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)" }}>
              📧 privacidade@amaliestetica.com.br
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-light)", marginTop: "0.25rem" }}>
              📱 (11) 93330-2691
            </p>
          </div>

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link href="/" style={{ fontSize: "0.875rem", color: "var(--color-primary)", fontWeight: 600 }}>
              ← Voltar para o início
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
