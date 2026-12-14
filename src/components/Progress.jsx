export default function Progress({ value, max, label }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}
      className="h-4 overflow-hidden rounded-full border-[3px] border-ink bg-white">
      <div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </div>
  );
}
