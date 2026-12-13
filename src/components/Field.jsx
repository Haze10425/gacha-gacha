import { cx } from '@/lib/cx.js';
import { INPUT } from '@/lib/ui.js';

const BORDER = { ok: 'border-[#1f9d78]', err: 'border-danger' };
const HELP = { ok: 'text-ok', err: 'text-danger' };

// tone: ok | err   right: 입력창 오른쪽에 붙는 버튼/텍스트
export default function Field({ label, id, help, tone, right, className, ...input }) {
  const helpId = help ? `${id}-help` : undefined;
  return (
    <div className={cx('mb-4', className)}>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-bold">{label}</label>
      <div className="flex items-center gap-2">
        <input id={id} aria-describedby={helpId} aria-invalid={tone === 'err' || undefined}
          className={cx(INPUT, 'min-h-12 min-w-0 flex-1', tone && BORDER[tone])} {...input} />
        {right}
      </div>
      {help && <p id={helpId} className={cx('mt-1.5 text-[13px]', tone ? HELP[tone] : 'text-muted')}>{help}</p>}
    </div>
  );
}
