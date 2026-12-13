import { cx } from '@/lib/cx.js';

const TONES = { default: 'bg-white', lilac: 'bg-lilac', gold: 'bg-gold' };
const SIZES = { md: 'p-[22px]', lg: 'p-6 md:p-8' };

export default function Panel({ title, tone = 'default', size = 'md', className, children, ...rest }) {
  return (
    <section className={cx('rounded-[22px] border-[3px] border-ink shadow-hard-lg', TONES[tone], SIZES[size], className)} {...rest}>
      {title && <h2 className="mb-3 text-2xl font-extrabold">{title}</h2>}
      {children}
    </section>
  );
}

