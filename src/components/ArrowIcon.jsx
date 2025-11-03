/**
 * ArrowIcon - Reusable arrow icon component
 * @param {string} direction - "left" or "right"
 */
export default function ArrowIcon({ direction = "left" }) {
  const pathData =
    direction === "left" ? "M15 18L9 12L15 6" : "M9 18L15 12L9 6";

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d={pathData}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
