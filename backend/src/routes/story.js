import express from 'express';

const router = express.Router();

router.post('/', (req, res) => {
  const { url } = req.body || {};

  if (!url || typeof url !== 'string' || !url.trim()) {
    return res.status(400).json({ error: 'Please provide a valid URL.' });
  }

  // Very basic URL validation for demo purposes
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL format.' });
  }

  const lower = url.toLowerCase();
  const isVideo = lower.includes('reel') || lower.includes('video');

  const imageDemoUrl =
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f';
  const videoDemoUrl =
    'https://www.w3schools.com/html/mov_bbb.mp4';

  const mediaUrl = isVideo ? videoDemoUrl : imageDemoUrl;
  const mediaType = isVideo ? 'video' : 'image';

  return res.json({ mediaUrl, mediaType });
});

export default router;
