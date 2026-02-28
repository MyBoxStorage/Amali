import styles from "./BrandsSection.module.css";

const BRANDS = [
  { name: "Allergan", sub: "Botox® Oficial" },
  { name: "Juvederm", sub: "Preenchimento Premium" },
  { name: "Sculptra", sub: "Bioestimulador" },
  { name: "Belotero", sub: "Ácido Hialurônico" },
  { name: "Radiesse", sub: "Bioestimulador" },
  { name: "Dysport", sub: "Toxina Botulínica" },
];

export default function BrandsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.label}>Trabalhamos exclusivamente com marcas certificadas e registradas na ANVISA</p>
        <div className={styles.track}>
          <div className={styles.inner}>
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div key={i} className={styles.brand}>
                <span className={styles.brandName}>{b.name}</span>
                <span className={styles.brandSub}>{b.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
