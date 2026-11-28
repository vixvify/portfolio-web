import styles from "./hero-sculpture.module.css";

export function HeroSculpture() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.system}>
        <div className={styles.rings} />
        <div className={styles.planet} />
        <div className={`${styles.rings} ${styles.foreground}`} />
        <div className={styles.moon} />
      </div>
      <div className={styles.flare} />
    </div>
  );
}
