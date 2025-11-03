import styles from "./NavigationArrows.module.css";
import ArrowIcon from "./ArrowIcon";

/**
 * NavigationArrows - Left and right navigation arrows
 * @param {boolean} showLeft - Whether to show left arrow
 * @param {boolean} showRight - Whether to show right arrow
 * @param {function} onLeftClick - Callback for left arrow click
 * @param {function} onRightClick - Callback for right arrow click
 */
export default function NavigationArrows({
  showLeft,
  showRight,
  onLeftClick,
  onRightClick,
}) {
  return (
    <>
      {showLeft && onLeftClick && (
        <button
          className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={onLeftClick}
          aria-label="Föregående kort"
        >
          <ArrowIcon direction="left" />
        </button>
      )}
      {showRight && onRightClick && (
        <button
          className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={onRightClick}
          aria-label="Nästa kort"
        >
          <ArrowIcon direction="right" />
        </button>
      )}
    </>
  );
}
