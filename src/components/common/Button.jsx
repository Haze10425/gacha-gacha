import { Link } from 'react-router-dom';
import { cx } from '@/lib/cx.js';

const BASE =
  'inline-flex flex-col items-center justify-center border-[3px] border-ink font-bold no-underline cursor-pointer transition duration-75 ' +
  'enabled:hover:-translate-y-0.5 enabled:hover:shadow-hard-lg enabled:active:translate-y-[3px] enabled:active:shadow-none ' +
  'disabled:cursor-not-allowed disabled:opacity-45 ' +
  'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-pink/55';

const VARIANTS = {
  default: 'bg-white text-ink',
  pink: 'bg-pink text-white',
  mint: 'bg-mint text-ink',
  gold: 'bg-gold text-ink',
  lilac: 'bg-lilac text-ink',
};
const SIZES = {
  sm: 'rounded-full px-3.5 py-1 text-sm shadow-hard-sm',
  md: 'rounded-2xl px-4 py-2.5 shadow-hard',
  lg: 'w-full rounded-2xl px-4 py-3.5 text-lg shadow-hard',
  xl: 'rounded-2xl px-3 py-3.5 text-xl font-extrabold shadow-hard',
};

// variant: default | pink | mint | gold | lilac     size: sm | md | lg | xl
export default function Button({ variant = 'default', size = 'md', block = false, to, className, children, ...rest }) {
  const cls = cx(BASE, VARIANTS[variant], SIZES[block ? 'lg' : size], className);
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}