/**
 * Image utility functions
 */

/**
 * Handles image loading errors by hiding the image element
 * @param {Event} e - Error event
 */
export function handleImageError(e) {
  e.target.style.display = "none";
}
