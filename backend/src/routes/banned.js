import express from 'express';

const router = express.Router();

// Demo list of banned hashtags
const BANNED_HASHTAGS = [
  'promo',
  'like4like',
  'follow4follow',
  'spam',
  'bot',
  'followme',
  'pornography',
  'violence',
  'harassment',
  'hate',
  'abuse',
];

router.post('/', (req, res) => {
  const { hashtags } = req.body || {};

  if (!hashtags || typeof hashtags !== 'string') {
    return res.status(400).json({ error: 'Please provide hashtags as a string.' });
  }

  // Normalize and split hashtags
  const raw = hashtags
    .split(/[\s,]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);

  const normalized = raw.map((tag) => {
    const noHash = tag.replace(/^#/, '');
    return noHash.toLowerCase();
  });

  const unique = Array.from(new Set(normalized));

  const banned = [];
  const safe = [];

  unique.forEach((tag, index) => {
    const original = raw[index] || `#${tag}`;
    if (BANNED_HASHTAGS.includes(tag)) {
      banned.push(`#${tag}`);
    } else {
      safe.push(`#${tag}`);
    }
  });

  return res.json({ banned, safe });
});

export default router;
