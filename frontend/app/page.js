'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Could be extended to search functionality
      alert('Search for: ' + searchQuery);
    }
  };

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heading}>
            Trending Hashtag:<br />
            <span className={styles.highlight}>Best Hashtags Generator</span>
          </h1>
          <p className={styles.subtitle}>
            Discover trending hashtags, find banned hashtags, and save Instagram stories in seconds
          </p>

          <form onSubmit={handleSearch} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Search hashtags, trends, or tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchButton}>
              Search
            </button>
          </form>

          <div className={styles.tools}>
            <h2>Our Tools</h2>
            <div className={styles.toolsGrid}>
              <Link href="/banned-hashtags" className={styles.toolCard}>
                <h3>Banned Hashtag Checker</h3>
                <p>Check if your hashtags are banned on Instagram</p>
              </Link>
              <Link href="/story-saver" className={styles.toolCard}>
                <h3>Instagram Story Saver</h3>
                <p>Download Instagram stories quickly and easily</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featureContent}>
          <h2>Why Choose Us?</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Fast & Reliable</h3>
              <p>Get instant results for your queries and downloads</p>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>🔒</div>
              <h3>Secure & Private</h3>
              <p>Your data is safe and encrypted with us</p>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>📱</div>
              <h3>Mobile Friendly</h3>
              <p>Works perfectly on all devices and platforms</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
