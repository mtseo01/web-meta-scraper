# 🔍 Meta Tag Scraper

Extract SEO metadata from any website - get titles, descriptions, and images from URLs.

## 🚀 Quick Start

```bash
# Install and run
npm install
cp .env.example .env
npm run dev
```

Server runs at `http://localhost:3000`

## 📖 API Usage

### Scrape Website Metadata

```bash
POST /api/scrape

{
  "url": "https://github.com"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "title": "GitHub: Let's build from here",
    "description": "GitHub is where developers...",
    "image": "https://github.com/og-image.png",
    "siteName": "GitHub",
    "favicon": "https://github.com/favicon.ico"
  },
  "scrapedAt": "2024-01-15T10:30:00.000Z"
}
```

### API Documentation

Visit `http://localhost:3000/api-docs` for Swagger UI

## 🛠️ Built With

- Express.js + TypeScript
- Cheerio (HTML parsing)
- Winston (logging)
- Swagger UI

## 🔧 Scripts

```bash
npm run dev     # Development
npm run build   # Build
npm start       # Production
```
