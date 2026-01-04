import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url') || '';

  if (!url.trim()) {
    return NextResponse.json(
      { error: 'Please provide a valid URL.' },
      { status: 400 }
    );
  }

  try {
    new URL(url);
  } catch {
    return NextResponse.json(
      { error: 'Invalid URL format.' },
      { status: 400 }
    );
  }

  const lower = url.toLowerCase();
  const isVideo = lower.includes('reel') || lower.includes('video');

  const imageDemoUrl =
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f';
  const videoDemoUrl =
    'https://www.w3schools.com/html/mov_bbb.mp4';

  const mediaUrl = isVideo ? videoDemoUrl : imageDemoUrl;
  const mediaType = isVideo ? 'video' : 'image';

  return NextResponse.json({ mediaUrl, mediaType });
}
