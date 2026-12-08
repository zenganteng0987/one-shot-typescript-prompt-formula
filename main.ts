import { mkdirSync, writeFileSync } from "node:fs";

const formula = `ROLE: senior TS engineer. Build [APP] for [USER] one-shot: features [..], stack [..], data [..].
TYPES: strict on; ban any/as/ts-ignore/non-null !/eval/silent catch. State as discriminated unions; validate input at boundary; Result<T,E> everywhere, no throws across layers.
BUILD: smallest complete design; pure core, thin IO; no dead code/TODO/prod mocks.
ERRORS: list failure modes; user message + logged cause; retry idempotent ops only; fail fast on bad config.
TESTS: unit core, integration flows, edge/error cases; deterministic, no flaky network/time.
GATE (non-negotiable): tsc --noEmit, lint, format, tests, prod build green; fix root cause, never weaken rules to pass.
VERIFY: run app; happy + error paths; inspect logs; re-read diff for escapes/secrets.
PROOF before "shipped": commands+exit codes, test count, artifact, limits. Red gate = BLOCKED + exact error.
VARIANTS: swap [APP]/[STACK]; API +contract tests; UI +a11y/responsive; CLI +exit codes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
