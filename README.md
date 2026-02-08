# team.flow

A Notion-style team dashboard built with **Next.js 14**, **Prisma**, **PostgreSQL**, and **NextAuth**. Clean, minimal, production-ready.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5.14-2D3748?logo=prisma)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)

## Features

- **Authentication** — Email/password with NextAuth.js (JWT sessions)
- **Kanban Board** — Drag-and-drop task management with columns (Backlog → In Progress → Review → Done)
- **Notes** — Inline editing with auto-save (debounced 800ms)
- **Calendar** — Monthly view with color-coded events and create modal
- **Team** — Member cards with live status indicators
- **AI Assistant** — Chat interface with context-aware responses based on project data
- **Global Search** — Search across tasks, notes, events, and team members (⌘K)
- **Dark Mode** — System-aware with manual toggle, persisted to localStorage
- **Responsive** — Collapsible sidebar, clean layout

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | NextAuth.js v4 |
| Styling | Tailwind CSS |
| Fonts | Newsreader + DM Sans |
| Toasts | react-hot-toast |
| Icons | lucide-react |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (local or cloud — [Supabase](https://supabase.com), [Neon](https://neon.tech), or [Railway](https://railway.app) all have free tiers)

### 1. Clone & install

```bash
git clone https://github.com/Yerima18/teamflow.git
cd teamflow
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
DATABASE_URL="postgresql://user:password@host:5432/teamflow"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
```

### 3. Database setup

```bash
npx prisma db push     # Create tables
npm run db:seed         # Seed sample data
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo login:** `adambagrilafia@gmail.com` / `password123`

## Deploy to Vercel

1. Push to GitHub
2. Import in [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Set build command: `prisma generate && next build`
5. Deploy

For the database, use **Supabase** or **Neon** (both have generous free tiers and work great with Vercel).

## Project Structure

```
teamflow/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth handler
│   │   ├── register/             # User registration
│   │   ├── tasks/                # Tasks CRUD
│   │   ├── notes/                # Notes CRUD
│   │   ├── events/               # Events CRUD
│   │   └── team/                 # Team members
│   ├── login/                    # Login page
│   ├── register/                 # Registration page
│   ├── layout.tsx                # Root layout + providers
│   ├── page.tsx                  # Dashboard (protected)
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   └── topbar.tsx
│   ├── pages/
│   │   ├── overview.tsx
│   │   ├── tasks.tsx             # Kanban board
│   │   ├── notes.tsx             # Note editor
│   │   ├── calendar.tsx
│   │   ├── team.tsx
│   │   └── ai-chat.tsx
│   ├── providers/
│   │   ├── auth-provider.tsx
│   │   └── theme-provider.tsx
│   └── ui/
│       ├── avatar.tsx
│       └── modal.tsx
├── lib/
│   ├── auth.ts                   # NextAuth config
│   ├── prisma.ts                 # Prisma singleton
│   └── get-user.ts               # Auth helper
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Sample data
├── types/
│   └── index.ts                  # TypeScript types
└── tailwind.config.ts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Create account |
| GET | `/api/tasks` | Fetch all tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks` | Update task (move, edit) |
| DELETE | `/api/tasks?id=` | Delete task |
| GET | `/api/notes` | Fetch all notes |
| POST | `/api/notes` | Create note |
| PUT | `/api/notes` | Update note |
| DELETE | `/api/notes?id=` | Delete note |
| GET | `/api/events` | Fetch events |
| POST | `/api/events` | Create event |
| DELETE | `/api/events?id=` | Delete event |
| GET | `/api/team` | Fetch team members |

All endpoints (except register) require authentication.

## Design

- **Aesthetic**: Notion-style — blocky, lots of white space, subtle borders, inline editing feel
- **Typography**: Newsreader (serif display) + DM Sans (body)
- **Palette**: Warm neutrals with `#D4A574` brand accent
- **Dark mode**: Full dark theme with smooth transitions

## Author

**Lafia Adam Bagri**
- GitHub: [@Yerima18](https://github.com/Yerima18)
- LinkedIn: [Lafia Adam Bagri](https://linkedin.com/in/lafia-adam-bagri-1b0a73263/)
- Email: adambagrilafia@gmail.com
