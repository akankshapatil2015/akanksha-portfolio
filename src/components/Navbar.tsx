'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { navItems, sectionNumber, siteConfig } from '@/data/site';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 700) setMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className='navbar'>
      <Link href='/#home' className='logo' onClick={closeMenu}>
        AP.
      </Link>

      <nav className='nav-links' aria-label='Primary'>
        {navItems.map((item) => (
          <Link key={item.id} href={`/#${item.id}`}>
            {item.label}
          </Link>
        ))}
      </nav>

      <Link href='/#contact' className='nav-button'>
        Let&apos;s Talk
      </Link>

      <button
        type='button'
        className={`menu-button ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls='mobile-menu'
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div id='mobile-menu' className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav className='mobile-nav-links' aria-label='Mobile'>
          {navItems.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} onClick={closeMenu}>
              <span>{sectionNumber(item.id)}</span> {item.label}
            </Link>
          ))}
        </nav>

        <div className='mobile-menu-footer'>
          <p>Frontend Engineer · AI-Assisted Development</p>
          <a href={`mailto:${siteConfig.email}`} onClick={closeMenu}>
            {siteConfig.email}
          </a>
        </div>
      </div>
    </header>
  );
}
