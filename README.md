# Hooks Simplified

Interactive demos, source code, and personal notes for every React hook — both the built-in hooks (`useContext`, `useRef`, `useMemo`, `useCallback`, `useReducer`, `useTransition`, `useDeferredValue`, `useLayoutEffect`, `useDebugValue`, `useImperativeHandle`, `useId`) and a collection of custom hooks (`useLocalStorage`, `useToggle`, `useDebounce`, `useAsync`, `useFetch`, `useScript`, and more).

Ported from the original [Create React App](https://github.com/loayalsaid1/hooks-simplified) version to **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui (Base UI)**.

## Features

- **Live demos** — every hook has a runnable example you can poke at in the browser
- **Source code browser** — the actual implementation files for each hook, served locally (no GitHub API calls at runtime)
- **Personal notes** — markdown notes per hook, syntax-highlighted
- **Video & links** — embedded YouTube tutorials plus links to official docs and blog articles
- **Client-side data fetching** via [TanStack Query](https://tanstack.com/query) with per-hook caching

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) — the page is statically prerendered for SEO
- TypeScript
- Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) (Base UI preset: `button`, `card`, `badge`, `separator`)
- [TanStack Query](https://tanstack.com/query) for client-side fetching
- [react-syntax-highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter) for code/notes display

## Project structure

```
src/
├── app/
│   ├── api/hook-source/route.ts   # GET ?hook=<name> → source files for a hook (fs-backed)
│   ├── demo.css                   # element styles inherited by the ported demos (scoped to #demo)
│   ├── layout.tsx                 # root layout + SEO metadata
│   ├── page.tsx                   # single-page app shell
│   └── globals.css                # Tailwind + shadcn theme tokens
├── components/                    # app UI (hook picker, sections, providers)
│   └── ui/                        # shadcn components
├── lib/
│   ├── hook-meta.ts               # hook metadata (isomorphic — used by API route too)
│   └── hooks.tsx                  # client registry: hook name → demo component
├── use<HookName>/                 # built-in hook demos (Main.tsx + helpers)
└── customHooks/<name>/            # custom hook demos (Main.tsx + <name>.hook.ts)
```

Notes live in `public/notes/<hookName>.txt` and are fetched at runtime.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts:

```bash
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint       # eslint
```

## Adding a hook

1. Create `src/useMyHook/Main.tsx` (or `src/customHooks/useMyHook/` for a custom hook, with a `useMyHook.hook.ts`)
2. Add an entry to `hookMeta` in `src/lib/hook-meta.ts` (`isCustomHook`, `videoLink`, and optionally `documentation`/`hookBlogArticle`)
3. Register the demo component in `src/lib/hooks.tsx`

The code browser, notes section, and video section pick it up automatically.

## Notes on the port

- The demo folders intentionally keep their original teaching-style code (refs during render, `setState` in effects, etc.). ESLint rules that would flag those patterns are relaxed for `src/use*/` and `src/customHooks/` only — see `eslint.config.mjs`.
- `tsconfig.json` has `strict: false` to keep the ported demo code readable; new app code is still fully typed.
- Browser APIs (`localStorage`, `navigator`, `window`) are guarded so pages server-render without hydration errors.
