import { cx } from '@/lib/cx.js';

export default function Checkbox({ checked, onChange, note, strong, children }) {
  return (
    <label className="relative flex cursor-pointer items-center gap-2 py-1.5">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden="true"
        className="grid size-[22px] flex-none place-items-center rounded-[7px] border-[3px] border-ink bg-white text-sm leading-none font-bold peer-checked:bg-mint peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink/55">
        {checked ? '✓' : ''}
      </span>
      <span className={cx('flex-1', strong ? 'text-[17px] font-bold' : 'text-[15px]')}>{children}</span>
      {note && <span className="text-[13px] text-muted">{note}</span>}
    </label>
  );
}
