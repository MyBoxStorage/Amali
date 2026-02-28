"use client";

import { useState } from "react";
import { X, MessageCircle, Send } from "lucide-react";
import styles from "./ChatWidget.module.css";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className={styles.wrapper}>
      {open && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <div className={styles.headerInfo}>
              <div className={styles.avatar}>A</div>
              <div>
                <p className={styles.name}>Amali Estética</p>
                <p className={styles.status}>
                  <span className={styles.dot} /> Online agora
                </p>
              </div>
            </div>
            <button className={styles.closeBtn} onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </div>

          <div className={styles.body}>
            {!sent ? (
              <>
                <div className={styles.bubble}>
                  ✨ Olá! Deixe seus dados e entraremos em contato para sua avaliação gratuita.
                </div>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Seu WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={styles.input}
                    required
                  />
                  <button type="submit" className={styles.sendBtn}>
                    <Send size={16} />
                    Quero minha avaliação
                  </button>
                </form>
              </>
            ) : (
              <div className={styles.success}>
                <div className={styles.successIcon}>✓</div>
                <p className={styles.successTitle}>Recebemos seu contato!</p>
                <p className={styles.successText}>
                  Em breve nossa equipe entrará em contato pelo WhatsApp.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        className={styles.fab}
        onClick={() => setOpen(!open)}
        aria-label="Chat"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
    </div>
  );
}
