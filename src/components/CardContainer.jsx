import { useState, useEffect, useRef, useCallback } from "react";
import CoverCard from "./CoverCard";
import ExerciseCard from "./ExerciseCard";
import NavigationArrows from "./NavigationArrows";
import ProgressIndicator from "./ProgressIndicator";
import styles from "./CardContainer.module.css";
import {
  ANIMATION_DURATION,
  MIN_SWIPE_DISTANCE,
  SWIPE_THRESHOLD,
} from "../utils/constants";

/**
 * CardContainer - Main container handling card navigation, swipe gestures, and animations
 * @param {array} exercises - Array of exercise objects
 */
export default function CardContainer({ exercises = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const animationTimeoutRef = useRef(null);
  const isAnimatingRef = useRef(false); // Use ref to avoid dependency issues

  const totalCards = exercises.length + 1; // +1 for cover card

  // Sync ref with state
  useEffect(() => {
    isAnimatingRef.current = isAnimating;
  }, [isAnimating]);

  // Shared function to start animation timeout
  const startAnimation = useCallback(() => {
    setIsAnimating(true);
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
    animationTimeoutRef.current = setTimeout(() => {
      setIsAnimating(false);
      animationTimeoutRef.current = null;
    }, ANIMATION_DURATION);
  }, []);

  // Cleanup animation timeout on unmount
  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  const goToNext = useCallback(() => {
    if (isAnimatingRef.current) return;
    let navigated = false;
    setCurrentIndex((prev) => {
      if (prev === totalCards - 1) return prev;
      navigated = true;
      return prev + 1;
    });
    // Only set animation state if navigation actually occurred
    if (navigated) {
      startAnimation();
    }
  }, [totalCards, startAnimation]);

  const goToPrevious = useCallback(() => {
    if (isAnimatingRef.current) return;
    let navigated = false;
    setCurrentIndex((prev) => {
      if (prev === 0) return prev;
      navigated = true;
      return prev - 1;
    });
    // Only set animation state if navigation actually occurred
    if (navigated) {
      startAnimation();
    }
  }, [startAnimation]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isAnimatingRef.current) return;

      if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious]);

  // Touch event handlers for swipe gestures
  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchMove = useCallback((e) => {
    // Prevent default scrolling while swiping horizontally
    if (touchStartX.current === null || touchStartY.current === null) return;

    const deltaX = e.touches[0].clientX - touchStartX.current;
    const deltaY = e.touches[0].clientY - touchStartY.current;

    // Only prevent default if horizontal swipe is more dominant than vertical
    if (
      Math.abs(deltaX) > Math.abs(deltaY) &&
      Math.abs(deltaX) > SWIPE_THRESHOLD
    ) {
      e.preventDefault();
    }
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (
        touchStartX.current === null ||
        touchStartY.current === null ||
        isAnimatingRef.current
      ) {
        touchStartX.current = null;
        touchStartY.current = null;
        return;
      }

      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      const deltaY = e.changedTouches[0].clientY - touchStartY.current;
      const absDeltaX = Math.abs(deltaX);
      const absDeltaY = Math.abs(deltaY);

      // Minimum swipe distance and horizontal swipe must be dominant
      if (absDeltaX > MIN_SWIPE_DISTANCE && absDeltaX > absDeltaY) {
        let navigated = false;
        // Check bounds using current state
        setCurrentIndex((prev) => {
          if (deltaX > 0 && prev > 0) {
            // Swipe right - go to previous
            navigated = true;
            return prev - 1;
          } else if (deltaX < 0 && prev < totalCards - 1) {
            // Swipe left - go to next
            navigated = true;
            return prev + 1;
          }
          return prev;
        });
        // Only set animation state if navigation actually occurred
        if (navigated) {
          startAnimation();
        }
      }

      touchStartX.current = null;
      touchStartY.current = null;
    },
    [totalCards, startAnimation]
  );

  const isFirstCard = currentIndex === 0;
  const isLastCard = currentIndex === totalCards - 1;

  return (
    <div
      className={styles.cardContainer}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="main"
      aria-label="Mindfulness övningar - Använd piltangenterna för att navigera"
    >
      <ProgressIndicator current={currentIndex} total={totalCards} />

      <div
        className={`${styles.cardWrapper} ${
          isAnimating ? styles.animating : ""
        }`}
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
        role="group"
        aria-label={`Kort ${currentIndex + 1} av ${totalCards}`}
      >
        {/* Cover Card (Card 0) */}
        <div
          className={styles.cardSlide}
          role="article"
          aria-label="Välkomstkort"
          aria-current={currentIndex === 0 ? "page" : undefined}
        >
          <CoverCard />
        </div>

        {/* Exercise Cards (Cards 1-10) */}
        {exercises.map((exercise, index) => (
          <div
            key={exercise.id}
            className={styles.cardSlide}
            role="article"
            aria-label={`Övning ${index + 1}: ${exercise.name}`}
            aria-current={currentIndex === index + 1 ? "page" : undefined}
          >
            <ExerciseCard exercise={exercise} />
          </div>
        ))}
      </div>

      <NavigationArrows
        showLeft={!isFirstCard}
        showRight={!isLastCard}
        onLeftClick={goToPrevious}
        onRightClick={goToNext}
      />
    </div>
  );
}
