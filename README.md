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

- **Role + parameters** — senior TS engineer; fill in app, user, features, stack, and data placeholders.
- **Strict typing, no escape hatches** — strict mode on; `any`, `as`, `ts-ignore`, non-null `!`, `eval`, and silent catches are banned; state is modeled as discriminated unions, input is validated at the boundary, and errors travel as `Result<T,E>` instead of throws across layers.
- **Explicit error handling** — failure modes are listed up front, with a user message plus a logged cause, retries only for idempotent operations, and fail-fast on bad config.
- **Tests + non-negotiable gate** — unit, integration, and edge/error tests, then `tsc --noEmit`, lint, format, tests, and production build must all be green; weakening rules to pass is forbidden.
- **Verification + proof** — run the app through happy and error paths, inspect logs, re-read the diff, and paste commands with exit codes, test count, artifact, and known limits before claiming "shipped"; a red gate means BLOCKED with the exact error.
- **Variants** — swap the placeholders, then add contract tests for APIs, a11y/responsive checks for UIs, or exit-code tests for CLIs.
