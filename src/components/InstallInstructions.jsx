import styles from "./InstallInstructions.module.css";

/**
 * InstallInstructions - Installation instructions for iOS Safari and Android Chrome
 */
export default function InstallInstructions() {
  return (
    <div className={styles.instructions}>
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>För iOS - Safari:</h3>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.stepIcon}>📤</span>
            <span>Öppna "Dela-menyn" genom att trycka på delningsikonen</span>
          </li>
          <li className={styles.step}>
            <span className={styles.stepIcon}>➕</span>
            <span>Välj "Lägg till på hemskärmen" från listan</span>
          </li>
          <li className={styles.step}>
            <span className={styles.stepIcon}>✓</span>
            <span>Välj "Lägg till" på nästa skärm</span>
          </li>
        </ol>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>För Android - Chrome:</h3>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.stepIcon}>⋮</span>
            <span>Tryck på menyknappen (tre punkter)</span>
          </li>
          <li className={styles.step}>
            <span className={styles.stepIcon}>🏠</span>
            <span>Välj "Lägg till på startskärmen"</span>
          </li>
          <li className={styles.step}>
            <span className={styles.stepIcon}>✓</span>
            <span>Bekräfta genom att trycka "Lägg till"</span>
          </li>
        </ol>
      </section>
    </div>
  );
}
