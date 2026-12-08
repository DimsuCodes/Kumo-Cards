// A circle that fills up. Example: <ProgressRing percent={67} />
export default function ProgressRing({ percent, size = 140 }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" role="img" aria-label={`${percent}% mastered`}>
      <circle cx="70" cy="70" r={radius} fill="none" stroke="#e6f4ff" strokeWidth="14" />
      <circle
        cx="70" cy="70" r={radius} fill="none" stroke="#6fb6ff" strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circumference}`}
        transform="rotate(-90 70 70)"
      />
      <text x="70" y="78" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0c447c">
        {percent}%
      </text>
    </svg>
  );
}
