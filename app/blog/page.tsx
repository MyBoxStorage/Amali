"use client";

import Link from "next/link";
import Image from "next/image";

const posts = [
  {
    slug: "botox-mitos-verdades",
    title: "Botox: 8 mitos e verdades que você precisa conhecer antes de fazer",
    excerpt: "O botox é o procedimento estético mais realizado no mundo, mas ainda cercado de dúvidas. Descubra o que é real e o que é exagero.",
    category: "Botox",
    readTime: "6 min",
    date: "18 Jan 2025",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80&fit=crop",
  },
  {
    slug: "bioestimulador-colageno",
    title: "Bioestimulador de colágeno: o que é e por que está em alta em 2025",
    excerpt: "Entenda como o bioestimulador funciona, quais são os tipos disponíveis e por que cada vez mais pacientes estão escolhendo esse tratamento.",
    category: "Bioestimulador",
    readTime: "5 min",
    date: "10 Jan 2025",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80&fit=crop",
  },
  {
    slug: "harmonizacao-facial-guia",
    title: "Guia completo de harmonização facial: tudo o que você precisa saber",
    excerpt: "Do conceito à aplicação: um guia detalhado sobre harmonização facial, quais procedimentos são usados, resultados esperados e cuidados.",
    category: "Harmonização",
    readTime: "8 min",
    date: "3 Jan 2025",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80&fit=crop",
  },
];

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <style>{`
        .blog-featured:hover { transform: translateY(-4px); box-shadow: 0 25px 60px rgba(0,0,0,0.12) !important; }
        .blog-card:hover { transform: translateY(-4px); box-shadow: 0 25px 60px rgba(0,0,0,0.12) !important; }
        .blog-featured, .blog-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
      `}</style>

      {/* HERO */}
      <section style={{ background: "var(--gradient-hero)", paddingTop: "calc(var(--nav-height) + 64px)", paddingBottom: "64px", textAlign: "center" }}>
        <div className="container">
          <span className="badge badge--white" style={{ marginBottom: "1.25rem" }}>Blog Amali</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 700, color: "white", lineHeight: 1.15, marginBottom: "1rem" }}>
            Conteúdo que <em style={{ color: "var(--color-rose-gold)" }}>transforma</em>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.75)", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
            Dicas, novidades e tudo sobre estética avançada escritos pelos especialistas da Amali.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section" style={{ background: "var(--color-off-white)" }}>
        <div className="container">
          {/* FEATURED */}
          <Link href={`/blog/${featured.slug}`} className="blog-featured" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "2.5rem", background: "white", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-lg)", marginBottom: "3rem", border: "1px solid var(--color-gray-light)" }}>
            <div style={{ position: "relative", minHeight: 380 }}>
              <Image src={featured.image} alt={featured.title} fill style={{ objectFit: "cover" }} />
              <div style={{ position: "absolute", top: 20, left: 20, background: "var(--color-rose-gold)", color: "white", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 14px", borderRadius: "9999px" }}>
                Destaque
              </div>
            </div>
            <div style={{ padding: "2.5rem 2rem", display: "flex", flexDirection: "column", justifyContent: "center", gap: "1rem" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ background: "rgba(142,31,45,0.1)", color: "var(--color-primary)", fontSize: "0.75rem", fontWeight: 700, padding: "3px 12px", borderRadius: "9999px" }}>
                  {featured.category}
                </span>
                <span style={{ fontSize: "0.78rem", color: "var(--color-text-light)" }}>{featured.date} · {featured.readTime} de leitura</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.7rem", fontWeight: 700, color: "var(--color-text)", lineHeight: 1.25 }}>
                {featured.title}
              </h2>
              <p style={{ fontSize: "0.95rem", color: "var(--color-text-light)", lineHeight: 1.7 }}>
                {featured.excerpt}
              </p>
              <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--color-primary)" }}>Ler artigo →</span>
            </div>
          </Link>

          {/* GRID */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "2rem" }}>
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card" style={{ background: "white", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)", border: "1px solid var(--color-gray-light)", display: "flex", flexDirection: "column" }}>
                <div style={{ position: "relative", height: 220 }}>
                  <Image src={post.image} alt={post.title} fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", flex: 1 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ background: "rgba(142,31,45,0.1)", color: "var(--color-primary)", fontSize: "0.72rem", fontWeight: 700, padding: "3px 10px", borderRadius: "9999px" }}>
                      {post.category}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-text-light)" }}>{post.date} · {post.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--color-text)", lineHeight: 1.3 }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--color-text-light)", lineHeight: 1.65, flex: 1 }}>
                    {post.excerpt}
                  </p>
                  <span style={{ fontWeight: 700, fontSize: "0.82rem", color: "var(--color-primary)" }}>Ler artigo →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "4rem" }}>
            <p style={{ fontSize: "1rem", color: "var(--color-text-light)", marginBottom: "1.5rem" }}>
              Quer saber qual procedimento é ideal para você?
            </p>
            <Link href="/contato" className="btn btn--primary btn--lg">
              Agendar Avaliação Gratuita
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
