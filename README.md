# FinFlow AI — Adaptive Recovery Agent

An AI-powered collections agent that learns from every borrower interaction. Built with Next.js, Groq LLM, and Hindsight memory.

> "An AI collections agent that learns from every borrower interaction."

## Features

- **Recovery Dashboard** — KPI cards for total borrowers, outstanding amount, recovery rate, and high-risk accounts
- **Borrower Management** — 5 demo Indian borrowers with risk scores, payment history, and recovery probability
- **AI Recovery Chat** — Memory-aware conversations powered by Groq (Llama 3.3 70B)
- **Memory Timeline** — Visual cards for salary delays, promised payments, missed commitments, and installment requests
- **Agent Learning Insights** — Preferred contact time, common objections, recommended strategies, and response rates

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Zustand (client state)
- Groq API (LLM)
- Hindsight (`@vectorize-io/hindsight-client`) with localStorage fallback

## Getting Started

### Prerequisites

- Node.js 18+
- A [Groq API key](https://console.groq.com/) (optional — fallback responses work without it)

### Installation

```bash
cd finflow-ai
npm install
cp .env.example .env.local
```

### Environment Variables

Create `.env.local` from `.env.example`:

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | Recommended | Groq API key for AI chat responses |
| `HINDSIGHT_API_URL` | Optional | Hindsight memory API URL (e.g. `http://localhost:8888`). Falls back to in-memory/localStorage when unset. |

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts    # Memory-aware AI chat endpoint
│   ├── borrowers/           # Borrower list & detail pages
│   └── page.tsx             # Dashboard
├── components/
│   ├── borrowers/           # Cards, badges, memory timeline
│   ├── chat/                # Recovery chat UI
│   ├── dashboard/           # Activity feed
│   ├── layout/              # App shell & navigation
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── data/borrowers.ts    # Mock borrower data
│   ├── groq.ts              # Groq API client
│   └── hindsight.ts         # Hindsight wrapper + localStorage fallback
├── store/use-app-store.ts   # Zustand chat state
└── types/index.ts           # TypeScript types
```

## Deploy to Vercel

1. Push the repo to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Add environment variables in Project Settings → Environment Variables:
   - `GROQ_API_KEY`
   - `HINDSIGHT_API_URL` (optional)
4. Deploy — Vercel auto-detects Next.js

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/finflow-ai)

## Demo Borrowers

| Name | Outstanding | Risk | Recovery |
|------|-------------|------|----------|
| Rahul Sharma | ₹87,500 | High | 58% |
| Priya Verma | ₹42,000 | Low | 89% |
| Aman Singh | ₹1,56,000 | High | 42% |
| Neha Kapoor | ₹62,500 | Medium | 71% |
| Arjun Mehta | ₹95,000 | Medium | 76% |

## License

MIT
