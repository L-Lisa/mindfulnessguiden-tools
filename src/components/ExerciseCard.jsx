import styles from "./ExerciseCard.module.css";
import { LOGO_PATH } from "../utils/constants";
import { handleImageError } from "../utils/imageUtils";

/**
 * ExerciseCard - Individual exercise card with name, duration, instructions, and logo
 * @param {Object} props - Component props
 * @param {Object} props.exercise - Exercise data object
 * @param {number} props.exercise.id - Unique exercise identifier
 * @param {string} props.exercise.name - Exercise name (e.g., "Bodyscan meditation")
 * @param {string} props.exercise.duration - Exercise duration (e.g., "8 minuter")
 * @param {string} props.exercise.instructions - Exercise instructions in Swedish
 * @returns {JSX.Element|null} Exercise card component or null if exercise is missing
 */
export default function ExerciseCard({ exercise }) {
  if (!exercise) return null;

  return (
    <div className={styles.exerciseCard} role="article">
      <div className={styles.watermark} aria-label="mindfulnessguiden.se">
        mindfulnessguiden.se
      </div>

      <div className={styles.content}>
        <h2 className={styles.exerciseName}>{exercise.name}</h2>

        <div className={styles.duration}>Tid: {exercise.duration}</div>

        <div className={styles.instructionsContainer}>
          <p className={styles.instructions}>{exercise.instructions}</p>
        </div>
      </div>

      <div className={styles.logoContainer}>
        <img
          src={LOGO_PATH}
          alt="Mindfulnessguiden logo"
          className={styles.logo}
          onError={handleImageError}
          loading="lazy"
          width="120"
          height="120"
        />
      </div>
    </div>
  );
}
