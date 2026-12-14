import { NavLink } from 'react-router-dom';
import { cx } from '../lib/cx.js';
import { NAV } from '../data/mock.js';
// 모바일 하단 탭 (md 이상에서는 숨김)
export default function TabBar() {
  return (
    <nav aria-label="하단 메뉴" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t-[3px] border-ink bg-white md:hidden">
      {NAV.map((n) => (
        <NavLink key={n.to} to={n.to} end className={({ isActive }) => cx('py-2.5 text-center text-[13px] no-underline', isActive ? 'font-bold text-pink' : 'text-ink')}>
          <i className="mx-auto mb-0.5 block size-[22px] rounded-full border-[3px] border-current" />
          {n.label}
        </NavLink>
      ))}
    </nav>
  );
}
