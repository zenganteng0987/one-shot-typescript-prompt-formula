# One-Shot TypeScript Prompt Formula

[![make.fun bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/zenganteng0987/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/zenganteng0987/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable, paste-ready prompt formula that makes an AI coding agent ship a clean, zero-bug TypeScript app in one pass.

## Run

Requires Node 22, no dependencies:

```sh
node main.ts
```

This writes the formula as UTF-8 text to `/output/entry.txt` (the `/output` folder is created recursively if needed).

## The formula in brief

- **Role + parameters** — senior TS engineer; fill in app, user, features, stack, data, and acceptance-example placeholders. One shot means the agent states its assumptions and asks nothing, shipping the smallest build with no TODOs, mocks, or dead code.
- **Strict typing, no escape hatches** — `strict` plus `noUncheckedIndexedAccess`; `any`, `as`, `ts-ignore`, non-null `!`, `eval`, and silent catches are banned; `unknown` is validated at boundaries, state is modeled as discriminated unions with exhaustive checks, and errors travel as `Result<T,E>` instead of throws across layers.
- **Design + explicit error handling** — pure core, thin IO, no extra dependency, secrets from env, and auth plus injection checks; typed errors carry a user message plus a logged cause, with timeouts, retries only for idempotent operations, and fail-fast on bad config.
- **Tests + non-negotiable gate** — unit, integration, and edge/empty/error/permission tests covering each acceptance example, then a clean install, lint, `tsc --noEmit`, tests, and production build must all be green; fix the root cause and rerun, never relax rules or tests.
- **Verification + proof** — run the app through happy and error paths, check logs and diff, and report commands, exit codes, tests/coverage, assumptions, and known limits; a red gate means BLOCKED with the exact error.
- **Variants** — swap the placeholders, then add contract/auth checks for APIs, a11y/responsive for UIs, or exit codes/help for CLIs.
