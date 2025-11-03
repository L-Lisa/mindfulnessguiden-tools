import Accordion from "./Accordion";
import InstallInstructions from "./InstallInstructions";
import styles from "./CoverCard.module.css";
import { LOGO_PATH } from "../utils/constants";
import { handleImageError } from "../utils/imageUtils";

/**
 * CoverCard - Landing card with intro, logo, and installation instructions
 */
export default function CoverCard() {
  return (
    <div className={styles.coverCard} role="article">
      <div className={styles.content}>
        <a
          href="https://mindfulnessguiden.se"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          mindfulnessguiden.se
        </a>

        <div className={styles.logoContainer}>
          <img
            src={LOGO_PATH}
            alt="Mindfulnessguiden logo"
            className={styles.logo}
            onError={handleImageError}
            loading="eager"
            width="200"
            height="200"
          />
        </div>

        <h1 className={styles.title}>
          Välkommen till Verktygslådan för mindfulnessguider
        </h1>

        <Accordion title="Safari browser: Såhär laddar du ned verktygslådan som app i telefonen >">
          <InstallInstructions />
        </Accordion>
      </div>
    </div>
  );
}
