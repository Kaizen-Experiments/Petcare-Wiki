# PawPedia

A comprehensive pet care wiki with AI-powered chat, built as a monorepo with Next.js and Express.

## Setup

1. Install all dependencies:
   ```bash
   npm run install:all
   ```

2. Add your Gemini API key to `.env`:
   ```
   GEMINI_API_KEY=your_key_here
   ```

3. Start both servers:
   ```bash
   npm run dev
   ```

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Project Structure

```
├── backend/          Express API (port 3001)
│   ├── data/         Pet breed JSON data
│   ├── routes/       API endpoints (pets, chat)
│   └── utils/        Gemini AI client
├── frontend/         Next.js app (port 3000)
│   ├── app/          Pages (home, pet detail, chat)
│   ├── components/   React components
│   ├── hooks/        Custom hooks (useChat, useHistory)
│   └── lib/          API client, constants
└── Resources/        Original reference HTML
```

## Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS
- **Backend**: Express.js, Node.js
- **AI**: Google Gemini 2.5 Flash
- **Data**: Static JSON
