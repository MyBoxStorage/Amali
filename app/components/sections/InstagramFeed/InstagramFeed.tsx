import Link from "next/link";
import Image from "next/image";
import { Instagram, Heart, MessageCircle, ExternalLink } from "lucide-react";
import styles from "./InstagramFeed.module.css";

const POSTS = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80&fit=crop",
    likes: "1.2k",
    comments: "48",
    caption: "Transformação completa com harmonização facial ✨",
    span: "wide",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop",
    likes: "987",
    comments: "33",
    caption: "Preenchimento labial natural e delicado 💋",
    span: "",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&fit=crop",
    likes: "2.1k",
    comments: "71",
    caption: "Bioestimulador de colágeno — pele renovada 🌸",
    span: "",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop",
    likes: "763",
    comments: "29",
    caption: "Nosso ambiente premium em Guarulhos 🏥",
    span: "",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&fit=crop",
    likes: "1.5k",
    comments: "55",
    caption: "Resultado botox natural — 0 dias de downtime ✅",
    span: "",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&q=80&fit=crop",
    likes: "892",
    comments: "41",
    caption: "Rinomodelação sem cirurgia — resultado incrível 👃",
    span: "tall",
  },
];

export default function InstagramFeed() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className="section-header__eyebrow">Instagram</span>
            <h2 className={styles.title}>
              Acompanhe nossas{" "}
              <em style={{ fontStyle: "italic", color: "var(--color-primary)" }}>transformações</em>
            </h2>
            <div className="divider divider--left" />
          </div>
          <a
            href="https://www.instagram.com/amaliesteticaavancada/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.igHandle}
          >
            <Instagram size={20} />
            <span>@amaliesteticaavancada</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <div className={styles.grid}>
          {POSTS.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/amaliesteticaavancada/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.post} ${post.span === "wide" ? styles.wide : ""} ${post.span === "tall" ? styles.tall : ""}`}
            >
              <Image
                src={post.img}
                alt={post.caption}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className={styles.overlay}>
                <div className={styles.stats}>
                  <span className={styles.stat}>
                    <Heart size={16} fill="white" color="white" />
                    {post.likes}
                  </span>
                  <span className={styles.stat}>
                    <MessageCircle size={16} fill="white" color="white" />
                    {post.comments}
                  </span>
                </div>
                <p className={styles.caption}>{post.caption}</p>
              </div>
            </a>
          ))}
        </div>

        <div className={styles.footer}>
          <a
            href="https://www.instagram.com/amaliesteticaavancada/"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn--outline ${styles.igBtn}`}
          >
            <Instagram size={18} />
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
