"use client";

import { useState } from "react";
import { MapPin, Clock, Phone, Send, CheckCircle } from "lucide-react";
import styles from "./page.module.css";

const UNITS = [
  { name: "Guarulhos", address: "Av. Salgado Filho, 1913, sala 4", phone: "(11) 93330-2691", whatsapp: "5511933302691" },
  { name: "Artur Alvim", address: "Rua Dr. Campos Moura, 162, sala 4", phone: "(11) 93330-2691", whatsapp: "5511933302691" },
  { name: "Barra Funda", address: "Rua Dr. Alfredo De Castro, 200, conj 1707", phone: "(11) 93330-2691", whatsapp: "5511933302691" },
  { name: "Praça da Árvore", address: "Av. Jabaquara, 891, sala 11", phone: "(11) 93330-2691", whatsapp: "5511933302691" },
  { name: "Santana", address: "Rua Duarte Azevedo, 431, sala 41", phone: "(11) 93330-2691", whatsapp: "5511933302691" },
];

const SERVICES = ["Botox", "Preenchimento Labial", "Bioestimulador", "Harmonização Facial", "Rinomodelação", "Lipoenzimática", "Não sei ainda — quero avaliar"];

export default function ContatoPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", unit: "", service: "", message: "", date: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 80px)", paddingBottom: "80px", textAlign: "center" }}>
        <div className="container">
          <span className="badge badge--rose" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>Avaliação Gratuita</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,5vw,4rem)", color: "white", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Inicie sua transformação
          </h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
            Agende sua avaliação gratuita. Sem compromisso, sem pressão — só cuidado e atenção especializada.
          </p>
        </div>
      </section>

      <section className="section section--off-white">
        <div className="container">
          <div className={styles.grid}>

            {/* FORM */}
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Agende sua avaliação gratuita</h2>
              <p className={styles.formSub}>Preencha o formulário e entraremos em contato em até 2 horas.</p>

              {sent ? (
                <div className={styles.success}>
                  <CheckCircle size={48} color="var(--color-primary)" />
                  <h3>Obrigado pelo seu interesse!</h3>
                  <p>Seu formulário foi enviado. Em breve nossa equipe entrará em contato para agendar sua avaliação gratuita.</p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label}>Nome completo *</label>
                      <input className={styles.input} type="text" required placeholder="Seu nome" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>WhatsApp *</label>
                      <input className={styles.input} type="tel" required placeholder="(11) 99999-9999" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>E-mail</label>
                    <input className={styles.input} type="email" placeholder="seu@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                  </div>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label}>Unidade desejada *</label>
                      <select className={styles.select} required value={form.unit} onChange={e => setForm({...form, unit: e.target.value})}>
                        <option value="">Selecione a unidade</option>
                        {UNITS.map(u => <option key={u.name} value={u.name}>{u.name}</option>)}
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Procedimento de interesse</label>
                      <select className={styles.select} value={form.service} onChange={e => setForm({...form, service: e.target.value})}>
                        <option value="">Selecione o procedimento</option>
                        {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Data preferencial</label>
                    <input className={styles.input} type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Mensagem (opcional)</label>
                    <textarea className={styles.textarea} rows={4} placeholder="Conte um pouco sobre o que deseja melhorar..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                  </div>
                  <button type="submit" className={`btn btn--primary ${styles.submitBtn}`}>
                    <Send size={16} /> Agendar minha avaliação gratuita
                  </button>
                  <p className={styles.formNote}>⚡ Respondemos em até 2 horas durante o horário comercial</p>
                </form>
              )}
            </div>

            {/* SIDEBAR */}
            <div className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h3 className={styles.sideTitle}>Fale pelo WhatsApp</h3>
                <p className={styles.sideSub}>Escolha a unidade mais próxima e fale diretamente com nossa equipe.</p>
                <div className={styles.unitList}>
                  {UNITS.map(u => (
                    <a key={u.name} href={`https://wa.me/${u.whatsapp}?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20gratuita%20na%20unidade%20${encodeURIComponent(u.name)}.`} target="_blank" rel="noopener noreferrer" className={styles.unitItem}>
                      <div className={styles.unitInfo}>
                        <div className={styles.unitName}>Amali {u.name}</div>
                        <div className={styles.unitAddr}>{u.address}</div>
                      </div>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" style={{ flexShrink: 0 }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    </a>
                  ))}
                </div>
              </div>
              <div className={styles.sideCard}>
                <h3 className={styles.sideTitle}>Horários de funcionamento</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {[["Segunda a Sexta", "9h às 19h"], ["Sábados", "9h às 14h"], ["Domingos e Feriados", "Fechado"]].map(([day, hours]) => (
                    <div key={day} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", padding: "8px 0", borderBottom: "1px solid var(--color-gray-light)" }}>
                      <span style={{ color: "var(--color-text)", fontWeight: 500 }}>{day}</span>
                      <span style={{ color: "var(--color-text-light)" }}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
