import { Outlet } from 'react-router-dom';
import { cx } from '@/lib/cx.js';
import { WRAP } from '@/lib/ui.js';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout({ guest = false }) {
  return (
    <div className={cx('flex min-h-screen flex-col', !guest && 'pb-[78px] md:pb-0')}>
      <Header guest={guest} />
      <main className={cx(WRAP, 'flex-1 pt-7 pb-5')}><Outlet /></main>
      <Footer />
    </div>
  );
}
