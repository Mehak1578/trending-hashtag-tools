# Trending Hashtag Tools - Backend

Node.js + Express API server for the Trending Hashtag Tools project.

## Routes

- `POST /api/banned`
  - Body: `{ "hashtags": "#tag1 #tag2, #tag3" }`
  - Returns: `{ "banned": string[], "safe": string[] }`

- `POST /api/story`
  - Body: `{ "url": "https://example.com/reel/..." }`
  - Demo logic only:
    - If URL includes `reel` or `video` → returns demo video
    - Else → returns demo image
  - Returns: `{ "mediaUrl": string, "mediaType": "image" | "video" }`

## Running

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.
