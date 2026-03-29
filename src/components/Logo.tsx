export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle */}
      <circle cx="100" cy="100" r="95" stroke="white" strokeWidth="3" />
      {/* Inner circle */}
      <circle cx="100" cy="100" r="82" stroke="#2563eb" strokeWidth="2.5" />

      {/* Stylized P */}
      <path
        d="M70 148 L70 60 L105 60 C125 60 138 72 138 90 C138 108 125 118 105 118 L88 118"
        stroke="#2563eb"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Stylized F overlapping */}
      <path
        d="M90 148 L90 80 L130 80"
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M90 108 L122 108"
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
