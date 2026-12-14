import { cx } from '../lib/cx.js';
const COLORS = { SSR: 'bg-gold', SR: 'bg-lilac', R: 'bg-mint', N: 'bg-fog' };
export default function RarityBadge({ grade, size = 'md' }) {
  return (
    <span className={cx('inline-block border-ink text-center font-bold text-ink', COLORS[grade],
      size === 'sm' ? 'rounded-[7px] border-2 px-2 text-xs' : 'w-[52px] rounded-[10px] border-[3px] text-[15px]')}>
      {grade}
    </span>
  );
}
