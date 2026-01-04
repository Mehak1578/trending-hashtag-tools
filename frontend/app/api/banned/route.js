import { NextResponse } from 'next/server';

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

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const hashtags = searchParams.get('hashtags') || '';

  if (!hashtags.trim()) {
    return NextResponse.json(
      { error: 'Please provide hashtags as a non-empty string.' },
      { status: 400 }
    );
  }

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

  unique.forEach((tag) => {
    if (BANNED_HASHTAGS.includes(tag)) {
      banned.push(`#${tag}`);
    } else {
      safe.push(`#${tag}`);
    }
  });

  return NextResponse.json({ banned, safe });
}
