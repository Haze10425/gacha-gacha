import { cx } from '../lib/cx.js';

const BALL_COLORS = { pink: 'bg-pink', gold: 'bg-gold', mint: 'bg-mint', white: 'bg-white' };
const BALLS = [
  ['8%', '6%', 'pink'], ['30%', '10%', 'gold'], ['52%', '5%', 'mint'],
  ['70%', '12%', 'white'], ['20%', '32%', 'mint'], ['50%', '34%', 'pink'],
];

export default function GachaMachine({ caption, shaking = false, className }) {
  return (
    <figure className={cx('relative grid place-items-center overflow-hidden rounded-[28px] border-[3px] border-ink bg-lilac px-2.5 pt-6 pb-2.5', className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.4)_0_12%,transparent_13%),radial-gradient(circle_at_85%_70%,rgba(255,255,255,.3)_0_18%,transparent_19%)]" />
      <div className={cx('relative z-1 h-[347px] w-[260px] max-md:scale-[.85]', shaking && 'animate-shake')}>
        {/* 유리 돔 */}
        <div className="absolute inset-x-[6%] top-0 h-[58%] overflow-hidden rounded-[50%_50%_12%_12%] border-4 border-ink bg-white/70">
          {BALLS.map(([left, bottom, color]) => (
            <span key={left + bottom} className={cx('absolute aspect-square w-1/5 rounded-full border-[3px] border-ink', BALL_COLORS[color])} style={{ left, bottom }} />
          ))}
        </div>
        {/* 몸통 */}
        <div className="absolute inset-x-0 bottom-0 h-[46%] rounded-[18px] border-4 border-ink bg-pink">
          <div className="absolute top-[18%] left-1/2 grid aspect-square w-[34%] -translate-x-1/2 place-items-center rounded-full border-4 border-ink bg-gold text-xs font-bold">PUSH</div>
          <div className="absolute bottom-[10%] left-1/2 h-[26%] w-[44%] -translate-x-1/2 rounded-t-[10px] border-4 border-ink bg-ink" />
        </div>
      </div>
      {caption && <figcaption className="relative z-1 mt-2.5 rounded-full border-[3px] border-ink bg-white px-3.5 py-0.5 text-sm">{caption}</figcaption>}
    </figure>
  );
}
