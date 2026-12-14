import { cx } from '../lib/cx.js';
export default function Chip({ active, onClick, children }) {
  return (
    <button type="button" aria-pressed={!!active} onClick={onClick}
      className={cx('cursor-pointer rounded-full border-[3px] border-ink px-4 py-[3px] text-[15px] font-bold focus-visible:outline-4 focus-visible:outline-pink/55',
        active ? 'bg-ink text-white' : 'bg-white hover:bg-lilac')}>
      {children}
    </button>
  );
}
