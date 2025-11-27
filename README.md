# Todo App

A modern Todo application built with Next.js 16, featuring SSR, i18n, and drag-and-drop.

## Tech Stack

- **Next.js 16** - App Router, Turbopack, SSR
- **React 19** - UI library
- **Redux Toolkit** - State management
- **TanStack Query** - Data fetching & caching
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **dnd-kit** - Drag and drop
- **Zod** - Schema validation
- **next-intl** - Internationalization (EN/FA)

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── api/              # Axios instance, query client
├── components/ui/    # Atomic design (atoms, molecules, organisms)
├── constants/        # App constants (locales, routes)
├── features/         # Feature-based modules
│   └── todos/
│       ├── api/      # Queries, mutations, endpoints
│       ├── components/
│       ├── hooks/
│       ├── schemas/  # Zod schemas
│       ├── store/    # Redux slice, selectors
│       └── types/
├── hooks/            # Shared hooks
├── i18n/             # Internationalization config
├── messages/         # Translation files (en.json, fa.json)
├── providers/        # React providers
├── store/            # Redux store config
├── types/            # Shared types
└── utils/            # Utility functions
```

## Development Guidelines

### Adding a New Feature

1. Create a folder under `src/features/[feature-name]/`
2. Add `api/`, `components/`, `hooks/`, `store/`, `types/` as needed
3. Export through `index.ts` barrel files

### Naming Conventions

- **Files**: `[name].[type].ts` (e.g., `todo.slice.ts`, `todo.queries.ts`)
- **Components**: PascalCase (`TodoList.tsx`)
- **Hooks**: camelCase with `use` prefix (`useTodoList.ts`)
- **Constants**: UPPER_SNAKE_CASE
- **Translation keys**: UPPER_SNAKE_CASE

### State Management

- **Redux**: UI state, filters, order, selected items
- **React Query**: Server state, API data, caching

### Styling

- Use Tailwind utility classes
- Use `cn()` utility for conditional classes
- Components follow atomic design pattern

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_BASE_URL=https://dummyjson.com
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with Turbopack |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

## License

MIT
