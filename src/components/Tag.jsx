import { cx } from '@/lib/cx.js';

const TONES = { pink: 'bg-pink text-white', mint: 'bg-mint text-ink', gold: 'bg-gold text-ink', lilac: 'bg-lilac text-ink', white: 'bg-white text-ink' };
export default function Tag({ tone = 'pink', children }) {
  return <span className={cx('inline-block -rotate-2 rounded-full border-[3px] border-ink px-3.5 py-px text-sm font-bold', TONES[tone])}>{children}</span>;
}
