import Link from "next/link";
import { ArrowRight, CheckCircle, ChevronDown, Star } from "lucide-react";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Botox em São Paulo | Amali Estética Avançada",
  description: "Suavize linhas de expressão com botox aplicado por especialistas certificados. Resultados naturais, sem downtime. 5 unidades em SP. Agende sua avaliação gratuita.",
};

const FAQ = [
  {
    q: "Botox dói? Como é a sensação durante o procedimento?",
    a: "O botox é aplicado com agulhas finas e a sensação é de leves picadas. A maioria dos pacientes relata desconforto mínimo. Utilizamos técnicas que minimizam o desconforto e, quando necessário, anestesia tópica.",
  },
  {
    q: "Quanto tempo dura o efeito do botox?",
    a: "O efeito do botox dura em média de 4 a 6 meses. Com aplicações regulares, muitos pacientes observam que o efeito pode se prolongar, pois o músculo perde força gradualmente.",
  },
  {
    q: "Em quanto tempo vejo o resultado do botox?",
    a: "Os resultados começam a aparecer entre 3 e 7 dias após a aplicação. O resultado completo é observado em 14 dias, quando fazemos a revisão para ajustes, se necessário.",
  },
  {
    q: "O botox deixa o rosto sem expressão?",
    a: "Não, quando aplicado corretamente. Nossa abordagem é sempre natural — suavizamos linhas sem engessar a expressão. Respeitamos a anatomia e a mobilidade de cada paciente.",
  },
  {
    q: "Existe idade mínima para fazer botox?",
    a: "Sim, a partir de 18 anos. O botox preventivo é recomendado a partir dos 25-30 anos para quem já apresenta linhas de expressão visíveis em repouso.",
  },
  {
    q: "Quais cuidados devo ter após o botox?",
    a: "Nas primeiras 4 horas evite deitar, praticar atividade física intensa, beber álcool e manipular a área tratada. Não massageie a região. Nossos especialistas fornecem um protocolo completo pós-procedimento.",
  },
];

export default function BotoxPage() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <div>
            <div className={styles.breadcrumb}>
              <Link href="/">Início</Link>
              <span>/</span>
              <Link href="/procedimentos">Procedimentos</Link>
              <span>/</span>
              <span>Botox</span>
            </div>
            <span className="badge badge--rose" style={{ marginBottom: "1rem", display: "inline-flex" }}>Mais Procurado</span>
            <h1 className={styles.heroTitle}>
              Botox — Suavidade que <em>respeita você</em>
            </h1>
            <p className={styles.heroSub}>
              Aplicação precisa de toxina botulínica para suavizar linhas de expressão
              com naturalidade total. Resultados que ressaltam sua beleza, não apagam sua história.
            </p>
            <div className={styles.heroStats}>
              <div className={styles.heroStat}><strong>4–6 meses</strong><span>de duração</span></div>
              <div className={styles.heroStatDiv} />
              <div className={styles.heroStat}><strong>30 min</strong><span>de procedimento</span></div>
              <div className={styles.heroStatDiv} />
              <div className={styles.heroStat}><strong>Zero</strong><span>tempo de recuperação</span></div>
            </div>
            <Link href="/contato" className="btn btn--rose btn--lg">
              Quero meu protocolo de Botox
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* O QUE É */}
      <section className={`section section--white ${styles.block}`}>
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="section-header__eyebrow">O que é</span>
              <h2 className={styles.blockTitle}>Toxina Botulínica: ciência e precisão a serviço da sua beleza</h2>
              <div className="divider divider--left" />
              <p className={styles.blockText}>
                O botox (toxina botulínica tipo A) é uma substância purificada que age bloqueando
                temporariamente os sinais nervosos responsáveis pela contração muscular. O resultado?
                Músculo relaxado, pele suavizada, expressão preservada.
              </p>
              <p className={styles.blockText}>
                Na Amali, cada aplicação é precedida de uma avaliação individualizada para mapear
                os pontos de tratamento, a dose ideal e o resultado esperado. Não existe protocolo
                genérico — cada rosto é único.
              </p>
            </div>
            <div className={styles.highlightBox}>
              <h3 className={styles.highlightTitle}>Áreas tratadas</h3>
              {["Linhas da testa (frontais)", "Pés de galinha (periocular)", "Linhas do glabela (entre sobrancelhas)", "Elevação de sobrancelha", "Lifting nasal sutil", "Pescoço (Pescoço de Nefertiti)", "Boca (rugas periorais)", "Sorriso gengival"].map((item) => (
                <div key={item} className={styles.checkItem}>
                  <CheckCircle size={16} color="var(--color-primary)" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className={`section section--off-white ${styles.block}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Benefícios</span>
            <h2 className="section-header__title">Por que o botox é o procedimento mais popular do mundo</h2>
            <div className="divider" />
          </div>
          <div className={styles.benefitsGrid}>
            {[
              { icon: "✨", title: "Resultado natural", desc: "Expressão preservada, linhas suavizadas. Ninguém precisa saber — a menos que você queira contar." },
              { icon: "⚡", title: "Rápido e sem downtime", desc: "30 minutos de procedimento. Você sai andando e volta às atividades normais no mesmo dia." },
              { icon: "🛡️", title: "Segurança comprovada", desc: "Um dos procedimentos mais estudados e realizados do mundo, com décadas de pesquisa clínica." },
              { icon: "⏱️", title: "Durabilidade real", desc: "4 a 6 meses de efeito. Com manutenção regular, o intervalo entre sessões pode aumentar." },
              { icon: "💆", title: "Prevenção do envelhecimento", desc: "Além de tratar, o botox previne o aprofundamento das rugas com uso regular e preventivo." },
              { icon: "🎯", title: "Precisão absoluta", desc: "Nossos especialistas mapeiam cada ponto de injeção com base na anatomia individual de cada paciente." },
            ].map((b) => (
              <div key={b.title} className={styles.benefitCard}>
                <span className={styles.benefitIcon}>{b.icon}</span>
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitDesc}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className={`section section--white ${styles.block}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Como funciona</span>
            <h2 className="section-header__title">Seu protocolo de botox na Amali</h2>
            <div className="divider" />
          </div>
          <div className={styles.steps}>
            {[
              { n: "01", title: "Avaliação gratuita", desc: "Consulta com especialista para mapear suas necessidades, expectativas e indicações clínicas." },
              { n: "02", title: "Mapeamento facial", desc: "Identificamos os pontos de aplicação, a dose adequada e o protocolo personalizado para seu rosto." },
              { n: "03", title: "Aplicação precisa", desc: "Procedimento de 30 minutos com agulhas ultrafinas. Mínimo desconforto, resultado máximo." },
              { n: "04", title: "Revisão em 14 dias", desc: "Retorno para avaliação do resultado e ajustes de precisão, garantindo perfeição total." },
            ].map((s) => (
              <div key={s.n} className={styles.step}>
                <div className={styles.stepNum}>{s.n}</div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`section section--off-white ${styles.block}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-header__eyebrow">Dúvidas frequentes</span>
            <h2 className="section-header__title">Tudo sobre Botox</h2>
            <div className="divider" />
          </div>
          <div className={styles.faqList}>
            {FAQ.map((item, i) => (
              <details key={i} className={styles.faqItem}>
                <summary className={styles.faqQ}>
                  <span>{item.q}</span>
                  <ChevronDown size={20} className={styles.faqIcon} />
                </summary>
                <p className={styles.faqA}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={`section section--primary ${styles.ctaSection}`}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div>
              <h2 className={styles.ctaTitle}>Pronta para suavizar suas linhas?</h2>
              <p className={styles.ctaSub}>Agende agora sua avaliação gratuita com uma de nossas especialistas em botox.</p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/contato" className="btn btn--rose btn--lg">
                Quero meu protocolo de Botox
                <ArrowRight size={18} />
              </Link>
              <a href="https://wa.me/5511933302691?text=Olá!%20Quero%20saber%20mais%20sobre%20Botox." target="_blank" rel="noopener noreferrer" className="btn btn--outline-white btn--lg">
                Tirar dúvidas pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
