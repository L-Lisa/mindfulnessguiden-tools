import styles from "./ProgressIndicator.module.css";

/**
 * ProgressIndicator - Shows current card position (e.g., "1/11", "2/11")
 * @param {number} current - Current card index (0-based)
 * @param {number} total - Total number of cards
 */
export default function ProgressIndicator({ current, total }) {
  return (
    <div className={styles.progressIndicator} role="status" aria-live="polite">
      <span className={styles.progressText}>
        {current + 1}/{total}
      </span>
    </div>
  );
}
