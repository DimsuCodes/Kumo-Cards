// A rounded bar. Example: <ProgressBar value={8} max={12} />
export default function ProgressBar({ value, max, color }) {
  const percent = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-fill" style={{ width: `${percent}%`, background: color }} />
    </div>
  );
}
