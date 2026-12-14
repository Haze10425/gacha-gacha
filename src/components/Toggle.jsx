export default function Toggle({ checked, onChange, children }) {
  return (
    <label className="relative flex cursor-pointer items-center gap-2 py-1.5 text-sm">
      <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden="true"
        className="relative block h-[26px] w-[46px] flex-none rounded-full border-[3px] border-ink bg-fog transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-ink after:transition-all peer-checked:bg-mint peer-checked:after:left-[22px] peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink/55" />
      <span>{children}</span>
    </label>
  );
}
