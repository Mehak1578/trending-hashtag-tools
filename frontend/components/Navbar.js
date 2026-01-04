'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';
import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            <span className={styles.logoText}>Trending Hashtags</span>
          </Link>
        </div>

        <button
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        <ul
          className={`${styles.navLinks} ${
            mobileMenuOpen ? styles.active : ''
          }`}
        >
          <li>
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/banned-hashtags"
              onClick={() => setMobileMenuOpen(false)}
            >
              Banned Hashtags
            </Link>
          </li>
          <li>
            <Link href="/story-saver" onClick={() => setMobileMenuOpen(false)}>
              Story Saver
            </Link>
          </li>
          <li>
            <a href="#more" onClick={() => setMobileMenuOpen(false)}>
              More
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
