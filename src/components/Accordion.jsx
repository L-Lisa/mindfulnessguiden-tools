import { useState, useId } from "react";
import styles from "./Accordion.module.css";

/**
 * Accordion - Reusable accordion component for installation instructions
 * @param {string} title - Text to show when closed
 * @param {React.ReactNode} children - Content to show when open
 */
export default function Accordion({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();
  const buttonId = useId();

  return (
    <div className={styles.accordion}>
      <button
        id={buttonId}
        className={styles.accordionHeader}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span>{title}</span>
        <span
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>
      {isOpen && (
        <div
          id={contentId}
          className={styles.accordionContent}
          role="region"
          aria-labelledby={buttonId}
        >
          {children}
        </div>
      )}
    </div>
  );
}
