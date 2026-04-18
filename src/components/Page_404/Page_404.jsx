import styles from "./Page_404.module.css";

const stats = [
  { label: "Status", value: "404" },
  { label: "Ruta", value: "No disponible" },
  { label: "Recovery", value: "Activa" },
];

const shortcuts = [
  {
    title: "Volver al inicio",
    description: "Regresa a la portada principal del proyecto.",
    href: "/",
    primary: true,
  },
  {
    title: "Ir a la demo",
    description: "Entrar directo a la suite de dashboards.",
    href: "/demo",
    primary: false,
  },
];

export default function Page404() {
  return (
    <section id="404" className={styles.section}>
      <div className={styles.backdropGlow} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />

      <div className={styles.shell}>
        <div className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.kicker}>Pagina no encontrada</span>
            <h1 className={styles.title}>
              El enlace se salio del mapa, pero la experiencia no tiene por que verse rota.
            </h1>
            <p className={styles.description}>
              Disene esta pantalla para que el error siga sintiendose parte del producto:
              clara, elegante y con una salida rapida hacia las vistas importantes.
            </p>

            <div className={styles.actions}>
              {shortcuts.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={item.primary ? styles.primaryAction : styles.secondaryAction}
                >
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.visualPanel}>
            <div className={styles.codePanel}>
              <span className={styles.codeLabel}>Signal Lost</span>
              <div className={styles.codeDigits}>
                <span>4</span>
                <span>0</span>
                <span>4</span>
              </div>
              <p className={styles.codeText}>
                La pagina solicitada no existe o cambio de ubicacion.
              </p>
            </div>

            <div className={styles.orbitCard}>
              <div className={styles.orbitRing} />
              <div className={styles.orbitRingInner} />
              <div className={styles.orbitCore}>404</div>
            </div>
          </div>
        </div>

        <div className={styles.statusRow}>
          {stats.map((item) => (
            <article key={item.label} className={styles.statusCard}>
              <span className={styles.statusLabel}>{item.label}</span>
              <strong className={styles.statusValue}>{item.value}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
