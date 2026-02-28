"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  {
    label: "Procedimentos",
    href: "/procedimentos",
    children: [
      { label: "Botox", href: "/procedimentos/botox" },
      { label: "Preenchimento Labial", href: "/procedimentos/preenchimento-labial" },
      { label: "Bioestimulador", href: "/procedimentos/bioestimulador" },
      { label: "Harmonização Facial", href: "/procedimentos/harmonizacao-facial" },
      { label: "Rinomodelação", href: "/procedimentos/rinomodelacao" },
      { label: "Lipoenzimática", href: "/procedimentos/lipoenzimatica" },
    ],
  },
  { label: "Unidades", href: "/unidades" },
  { label: "Antes e Depois", href: "/antes-e-depois" },
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled || !isHome ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          {/* LOGO */}
          <Link href="/" className={styles.logo}>
            <div className={styles.logoMark}>
              <span className={styles.logoA}>A</span>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>Amali</span>
              <span className={styles.logoSub}>Estética Avançada</span>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className={styles.nav} ref={dropdownRef}>
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className={styles.navItem}>
                {item.children ? (
                  <>
                    <button
                      className={`${styles.navLink} ${pathname.startsWith(item.href) ? styles.active : ""}`}
                      onClick={() =>
                        setActiveDropdown(activeDropdown === item.label ? null : item.label)
                      }
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`${styles.chevron} ${activeDropdown === item.label ? styles.chevronOpen : ""}`}
                      />
                    </button>
                    {activeDropdown === item.label && (
                      <div className={styles.dropdown}>
                        {item.children.map((child) => (
                          <Link key={child.href} href={child.href} className={styles.dropdownItem}>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${pathname === item.href ? styles.active : ""}`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <Link href="/contato" className={`btn btn--rose btn--sm ${styles.headerCta}`}>
            Agendar
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            className={styles.mobileToggle}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ""}`}>
        <nav className={styles.mobileNav}>
          {NAV_ITEMS.map((item) => (
            <div key={item.href}>
              <Link href={item.href} className={styles.mobileNavLink}>
                {item.label}
              </Link>
              {item.children && (
                <div className={styles.mobileSubmenu}>
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} className={styles.mobileSubmenuLink}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/contato" className={`btn btn--primary ${styles.mobileCta}`}>
            Agendar Avaliação Gratuita
          </Link>
        </nav>
      </div>

      {mobileOpen && (
        <div className={styles.mobileOverlay} onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}
