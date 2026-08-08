export default function Pokeball({ size = 24, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block align-middle shrink-0 ${className}`}
    >
      <path
        d="M 50 10 A 40 40 0 0 1 90 50 L 70 50 A 20 20 0 0 0 30 50 L 10 50 A 40 40 0 0 1 50 10 Z"
        fill="#EF4444"
      />

      <path
        d="M 10 50 A 40 40 0 0 0 90 50 L 70 50 A 20 20 0 0 1 30 50 L 10 50 Z"
        fill="#F9FAFB"
      />

      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="#1F2937"
        strokeWidth="6"
        fill="none"
      />

      <line
        x1="10"
        y1="50"
        x2="30"
        y2="50"
        stroke="#1F2937"
        strokeWidth="6"
      />
      <line
        x1="70"
        y1="50"
        x2="90"
        y2="50"
        stroke="#1F2937"
        strokeWidth="6"
      />

      <circle
        cx="50"
        cy="50"
        r="12"
        fill="#F9FAFB"
        stroke="#1F2937"
        strokeWidth="6"
      />

      <circle
        cx="50"
        cy="50"
        r="5"
        fill="#1F2937"
      />
    </svg>
  );
}