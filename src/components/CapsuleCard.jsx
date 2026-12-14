import { cx } from '../lib/cx.js';
import ItemImage from './ItemImage.jsx';
import RarityBadge from './RarityBadge.jsx';

// variant: inventory | result      index: 결과 모달에서 순서대로 떨어지는 연출용
export default function CapsuleCard({ item, count = 0, locked = false, isNew = false, variant = 'inventory', index = 0 }) {
  const result = variant === 'result';
  return (
    <li
      style={result ? { animationDelay: `${Math.min(index, 6) * 50}ms` } : undefined}
      className={cx(
        'relative flex flex-col items-center justify-center gap-1 border-[3px] border-ink bg-white px-2 pt-3 pb-2.5 text-center',
        result ? 'aspect-[3/3.7] animate-drop rounded-[14px]' : 'rounded-[18px] transition-transform hover:-translate-y-[3px] hover:-rotate-1',
        !locked && item.grade === 'SSR' && 'shadow-[0_0_0_4px_var(--color-gold)]'
      )}
    >
      {isNew && <span className="absolute -top-1.5 -left-1.5 -rotate-[8deg] rounded-full border-2 border-ink bg-pink px-2 text-[11px] font-black text-white">NEW</span>}
      {!result && count > 0 && <span className="absolute top-2 right-2 rounded-full bg-ink px-2 text-xs font-bold text-white">×{count}</span>}
      <div className={cx(locked && 'opacity-15 brightness-0')}><ItemImage item={item} size={result ? 68 : 84} /></div>
      <b className="text-[15px]">{locked ? '???' : item.name}</b>
      <RarityBadge grade={item.grade} size="sm" />
    </li>
  );
}
