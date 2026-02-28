import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Harmonização Facial | Amali Estética Avançada", description: "Protocolo completo de harmonização facial personalizado. Equilíbrio e simetria com segurança clínica. 5 unidades em SP." };

const FAQ = [
  { q: "O que é harmonização facial?", a: "É um conjunto de técnicas minimamente invasivas — botox, preenchimento, bioestimulador, rinomodelação — que trabalham juntas para equilibrar e harmonizar os traços do rosto de forma personalizada." },
  { q: "A harmonização facial é segura?", a: "Sim, quando realizada por profissionais habilitados com produtos registrados na ANVISA. Na Amali, todos os protocolos seguem rigorosos critérios de segurança clínica." },
  { q: "Quanto tempo dura o resultado da harmonização?", a: "Depende das técnicas utilizadas. Em média, os resultados duram de 6 a 18 meses. Com manutenção adequada, o resultado pode ser prolongado indefinidamente." },
  { q: "Vou ficar com aparência artificial?", a: "Não. Nossa filosofia é a naturalidade. Respeitamos a anatomia de cada paciente e buscamos sempre realçar a beleza individual, não criar um padrão artificial." },
  { q: "Qual o tempo de recuperação?", a: "A maioria dos procedimentos tem recuperação mínima. Pode haver leve inchaço e hematomas nos primeiros dias. Em geral, você volta às atividades no mesmo dia." },
  { q: "A harmonização é para qualquer idade?", a: "Sim, a partir de 18 anos. A indicação e as técnicas são totalmente adaptadas para cada fase da vida, desde o preventivo dos 20 anos até o rejuvenescimento completo dos 50+." },
];

export default function HarmonizacaoFacialPage() {
  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px" }}>
        <div className="container"><div style={{ maxWidth: 680 }}>
          <div style={{ display: "flex", gap: 8, fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", marginBottom: "1rem", alignItems: "center" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)" }}>Início</Link><span>/</span><Link href="/procedimentos" style={{ color: "rgba(255,255,255,0.6)" }}>Procedimentos</Link><span>/</span><span style={{ color: "white" }}>Harmonização Facial</span>
          </div>
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Protocolo Completo</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Harmonização Facial — <em style={{ fontStyle: "italic", color: "var(--color-rose-gold)" }}>sua melhor versão</em>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, marginBottom: "2rem" }}>Protocolo personalizado que combina as melhores técnicas para equilibrar e harmonizar cada traço do seu rosto com naturalidade e precisão.</p>
          <Link href="/contato" className="btn btn--rose btn--lg">Quero minha harmonização <ArrowRight size={18} /></Link>
        </div></div>
      </section>
      <section className="section section--white"><div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <div>
            <span className="section-header__eyebrow">O protocolo</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 600, lineHeight: 1.2, marginBottom: "1.5rem" }}>Uma abordagem completa e personalizada</h2>
            <div className="divider divider--left" />
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)", marginBottom: "1rem" }}>A harmonização facial não é um procedimento único — é um planejamento. Avaliamos proporções, simetria, volumes e identidade facial para montar o protocolo ideal.</p>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--color-text-light)" }}>Cada paciente tem um mapa único: não existem dois protocolos iguais na Amali.</p>
          </div>
          <div style={{ background: "var(--color-off-white)", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--color-gray-light)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, marginBottom: "1.5rem" }}>Técnicas incluídas</h3>
            {["Toxina Botulínica (Botox)", "Preenchimento com ácido hialurônico", "Bioestimulador de colágeno", "Rinomodelação não-cirúrgica", "Lifting de sobrancelha", "Contorno de mandíbula e mento"].map(item => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderBottom: "1px solid var(--color-gray-light)", fontSize: "0.9rem" }}>
                <CheckCircle size={16} color="var(--color-primary)" />{item}
              </div>
            ))}
          </div>
        </div>
      </div></section>
      <section className="section section--off-white"><div className="container">
        <div className="section-header"><span className="section-header__eyebrow">Dúvidas</span><h2 className="section-header__title">Tudo sobre Harmonização Facial</h2><div className="divider" /></div>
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
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", marginBottom: "1rem" }}>Sua harmonização começa aqui</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", marginBottom: "2rem" }}>Avaliação gratuita para montar seu protocolo personalizado.</p>
        <Link href="/contato" className="btn btn--rose btn--lg">Quero minha avaliação gratuita <ArrowRight size={18} /></Link>
      </div></section>
    </>
  );
}
