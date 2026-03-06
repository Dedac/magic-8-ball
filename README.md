# 🎱 Magic 8 Ball

A fun Magic 8 Ball web app with configurable response sets and AI mode.

## Tech Stack
- **Backend:** Node.js, Express, TypeScript
- **Frontend:** Angular 19, SCSS
- **AI:** Copilot SDK (local endpoint on port 1234)

## Quick Start

```bash
# Install all dependencies
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..

# Run both server and client in dev mode
npm run dev
```

- **Frontend:** http://localhost:4200 (proxies API to server)
- **Server:** http://localhost:3000

## Response Sets
- **Classic** — The original 20 Magic 8 Ball responses
- **Positive** — All encouraging answers
- **Negative** — All discouraging answers
- **Sarcastic** — Witty, sarcastic responses
- **Work** — Office and career-themed responses

## AI Mode
Toggle to AI mode to get mystical responses powered by a local Copilot model. Falls back to the Classic set if the AI endpoint is unavailable.

## API

| Endpoint | Method | Description |
|-----------|--------|-------------|
| `/api/sets` | GET | List available response sets |
| `/api/shake` | POST | Get a Magic 8 Ball response |

### POST /api/shake
```json
{
  "question": "Will I get a promotion?",
  "mode": "set",
  "setName": "classic"
}
```
