'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function BannedHashtagsPage() {
  const [hashtags, setHashtags] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('http://localhost:5000/api/banned', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hashtags }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to check hashtags');
      }

      setResults(data);
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (results?.safe.length > 0) {
      const text = results.safe.join(', ');
      navigator.clipboard.writeText(text).then(() => {
        alert('Safe hashtags copied to clipboard!');
      });
    }
  };

  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h1 className={styles.heading}>Banned Hashtag Checker</h1>
        <p className={styles.description}>
          Check if your hashtags are banned or restricted on Instagram. Paste your hashtags below to get instant results.
        </p>

        <form onSubmit={handleCheck} className={styles.form}>
          <textarea
            placeholder="Paste hashtags here (comma or space separated)&#10;Example: #travel #photography #lifestyle"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            className={styles.textarea}
            rows="6"
          ></textarea>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading || !hashtags.trim()}
          >
            {loading ? 'Checking...' : 'Check Hashtags'}
          </button>
        </form>

        {error && <div className={styles.error}>{error}</div>}

        {results && (
          <div className={styles.resultsContainer}>
            {results.banned.length > 0 && (
              <div className={styles.resultSection}>
                <h2>Banned Hashtags ({results.banned.length})</h2>
                <div className={styles.pillsContainer}>
                  {results.banned.map((hashtag, index) => (
                    <span key={index} className={`${styles.pill} ${styles.banned}`}>
                      {hashtag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {results.safe.length > 0 && (
              <div className={styles.resultSection}>
                <div className={styles.resultHeader}>
                  <h2>Safe Hashtags ({results.safe.length})</h2>
                  <button
                    onClick={copyToClipboard}
                    className={styles.copyButton}
                  >
                    Copy All
                  </button>
                </div>
                <div className={styles.pillsContainer}>
                  {results.safe.map((hashtag, index) => (
                    <span key={index} className={`${styles.pill} ${styles.safe}`}>
                      {hashtag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {results.banned.length === 0 && results.safe.length === 0 && (
              <div className={styles.noResults}>
                No valid hashtags found. Please try again.
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
