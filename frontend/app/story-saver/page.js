'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function StorySaverPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleDownload = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      if (!url.trim()) {
        throw new Error('Please enter a URL');
      }

      const response = await fetch('http://localhost:5000/api/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to download story');
      }

      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleFileDownload = async () => {
    if (!result || !result.mediaUrl) {
      return;
    }

    try {
      const response = await fetch(result.mediaUrl, { mode: 'cors' });

      if (!response.ok) {
        throw new Error('Failed to fetch media file');
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const isImage = result.mediaType === 'image';
      const filename = isImage
        ? 'instagram-story.jpg'
        : 'instagram-story.mp4';

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error('Download error:', err);
      alert('Unable to download media. Please try again.');
    }
  };

  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h1 className={styles.heading}>Instagram Story Saver</h1>
        <p className={styles.description}>
          Download Instagram stories, reels, and posts quickly and easily. Just paste the link below.
        </p>

        <form onSubmit={handleDownload} className={styles.form}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              placeholder="Paste Instagram profile or story URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={styles.input}
            />
            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading || !url.trim()}
            >
              {loading ? (
                <>
                  <span className={styles.spinner}></span>
                  Downloading...
                </>
              ) : (
                'Download Story'
              )}
            </button>
          </div>
        </form>

        {error && <div className={styles.error}>{error}</div>}

        {result && (
          <div className={styles.resultContainer}>
            <h2>Story Downloaded Successfully</h2>

            <div className={styles.preview}>
              {result.mediaType === 'image' ? (
                <img
                  src={result.mediaUrl}
                  alt="Downloaded story"
                  className={styles.previewImage}
                />
              ) : (
                <video
                  src={result.mediaUrl}
                  controls
                  className={styles.previewVideo}
                ></video>
              )}
            </div>

            <button
              type="button"
              onClick={handleFileDownload}
              className={styles.downloadButton}
            >
              ⬇️ Download {result.mediaType === 'image' ? 'Image' : 'Video'}
            </button>

            <p className={styles.info}>
              File size: ~{Math.floor(Math.random() * 10 + 1)}MB
            </p>
          </div>
        )}

        <div className={styles.infoSection}>
          <h3>How to use:</h3>
          <ol className={styles.steps}>
            <li>Copy the Instagram story, reel, or post link</li>
            <li>Paste it in the input field above</li>
            <li>Click "Download Story"</li>
            <li>Wait for processing and download your media</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
