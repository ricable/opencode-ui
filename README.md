# OpenCode UI (Dojo)

A Next.js-based desktop/web UI for the OpenCode multi‑provider AI agent system. It provides rich session management, tool execution oversight, provider dashboards, and MCP integrations. This repository hosts the primary UI app under `src/dojo` along with supporting docs and reference code.

## Overview

OpenCode UI exposes most of the functionality of [OpenCode](https://github.com/sst/opencode/) itself, including:

- Multi‑provider sessions (OpenAI, Anthropic, Google, Groq, and local backends)
- Real‑time chat with tool execution, approvals, and auditability
- Timeline, checkpoints, and diffs for iterative work
- MCP server configuration and monitoring

Additionally, the UI offers:

- Provider health, cost tracking, and analytics views
- Built with Next.js 15, React 19, TypeScript, Tailwind, and Zustand

## Repository Layout

- `src/dojo/`: Primary Next.js application (OpenCode UI)
- `docs/`: Documentation content (Mintlify)
- `code/`: Reference/related code (e.g., OpenCode sources)
- Root `package.json`: Convenience scripts to run UI + backend together

## Prerequisites

- Node.js 20+ and `pnpm`
- OpenCode CLI on your PATH to run the backend (`opencode`)
  Install via: `npm i -g opencode-ai` (or use your preferred method)
- On macOS, some packages may require: `brew install protobuf`

## Quick Start

From the repository root:

```bash
pnpm install
pnpm dev
```

This starts the OpenCode backend (`opencode serve`) and the Next.js dev server.
UI runs at http://localhost:3000.

If you prefer to run the UI only:

```bash
pnpm -C src/dojo dev
```

Production mode:

```bash
pnpm build # optional: build the Next.js app (from src/dojo)
pnpm start # starts backend + Next.js in production mode
```

## Scripts

Root scripts (delegating to `src/dojo`):

- `pnpm dev`: Start backend + Next.js dev
- `pnpm start`: Start backend + Next.js prod

Useful `src/dojo` scripts:

- `pnpm -C src/dojo dev`: Next.js dev server
- `pnpm -C src/dojo build`: Production build
- `pnpm -C src/dojo start`: Start built app
- `pnpm -C src/dojo test`, `test:watch`, `test:coverage`: Vitest
- `pnpm -C src/dojo test:e2e`, `test:e2e:ui`: Playwright

Note: Combined scripts use `opencode serve` under the hood. Ensure the `opencode` CLI is installed.

## Configuration & Concepts

- OpenCode configuration: global/project JSON with provider, MCP, LSP, and agent settings
- Agents and rules: optional `AGENTS.md` model/behavior rules at global or project scope
- MCP servers: configure local/remote servers; manage via UI
- Real‑time updates: WebSocket‑driven session, tool, and provider state

See `plan.md` and `CLAUDE.md` for architecture background and development guidance.

## Testing

Run tests from the UI app:

```bash
pnpm -C src/dojo test            # unit/integration
pnpm -C src/dojo test:coverage   # coverage report
pnpm -C src/dojo test:e2e        # Playwright E2E
pnpm -C src/dojo test:e2e:ui     # Playwright UI
```

## Tech Stack

- Next.js 15, React 19, TypeScript 5
- Tailwind CSS 4, shadcn/ui, Radix UI, Framer Motion
- Zustand for state; MSW + Vitest + Playwright for testing

## Contributing

- Follow TypeScript‑first patterns and shadcn/ui composition
- Keep API access centralized in the OpenCode client
- Add/maintain tests for new features and regressions
- Refer to `plan.md` for product direction and feature mapping

---

If you’d like additional setup scripts (e.g., “backend only”, “web only”), open an issue or request and we can add them at the root.
