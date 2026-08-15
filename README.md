# BUILD Starter

Your workspace for the BrainSAIT BUILD program — 14 days, idea to shipped product.

This repo is yours. Fork it, break it, ship from it. It's wired to reference the same
stack the real BrainSAIT platform runs on (Cloudflare Workers, GitHub Actions, MCP) —
you're not building in a sandbox, you're building the same shape of thing that's live
in production right now.

## Structure

```
src/           # your Worker — starts as a minimal fetch handler
.github/       # CI: typecheck + deploy on push to main
docs/          # day-by-day build log — write here as you go
```

## Day-by-day

Match your work here to the curriculum in your Second Brain (Notion). Each day has
a theory lesson + a hands-on lab — the lab output usually becomes a commit here.

| Day | Focus | What lands in this repo |
|---|---|---|
| 0 | Ignition | `src/index.ts` — a Worker that responds to one route |
| 1 | Define | `docs/prd.md` — your PRD |
| 2 | Build | Core logic in `src/` |
| 3 | Integrate | Wire a real API (payments, automation, whatever your idea needs) |
| 4 | Validate | Tests, security pass |
| 5 | Launch | Deploy for real, `.github/workflows/deploy.yml` goes live |

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run deploy   # ship it (needs your own Cloudflare account + wrangler login)
```

## Reference

- The BrainSAIT System Simulator (in your Second Brain) shows you the real, live
  version of every layer this starter touches — study it before you build.
- `/LEARN` and `/SOLUTIONS` on the storefront are the open reference library.

---

Built during the BrainSAIT BUILD program. Ship something real.
