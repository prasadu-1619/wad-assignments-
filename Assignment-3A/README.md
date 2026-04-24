# Static Site Server — Node.js + Express

A beginner-friendly static site server.

## Project Structure

```
static-site/
├── server.js          # Express server
├── package.json       # Dependencies & scripts
└── public/            # All static files (served automatically)
    ├── index.html     # Homepage
    ├── about.html     # About page
    ├── style.css      # Stylesheet
    └── script.js      # Client-side JavaScript
```

## How to Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Open in your browser
```
http://localhost:3000
```

## Dev Mode (auto-restart on file changes)
```bash
npm run dev
```

## Routes
| URL        | Response            |
|------------|---------------------|
| `/`        | `public/index.html` |
| `/about`   | `public/about.html` |
| `/style.css` | `public/style.css` |
| `/script.js` | `public/script.js` |
| `/*`       | `public/index.html` (fallback) |
