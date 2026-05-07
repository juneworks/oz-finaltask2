'use client';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { toggleTheme, setLanguage } from '@/store/settingsSlice';
import Link from 'next/link';

export default function Navbar() {
  const dispatch = useDispatch();
  const { theme, lang } = useSelector((state: RootState) => state.settings);

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '10px' }}>
      <button onClick={() => dispatch(toggleTheme())}>모드: {theme}</button>
      <button onClick={() => dispatch(setLanguage('ko'))}>KO</button>
      <button onClick={() => dispatch(setLanguage('en'))}>EN</button>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '15px' }}>
        <Link href="/">홈</Link>
        <Link href="/about">소개</Link>
      </div>
    </nav>
  );
} 