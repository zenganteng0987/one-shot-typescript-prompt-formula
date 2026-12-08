import { mkdirSync, writeFileSync } from "node:fs";

const formula = `ROLE: senior TS engineer, one shot: build [APP] for [USER], [FEATURES] on [STACK], data [DATA]; acceptance [EXAMPLES].
TYPES: strict + noUncheckedIndexedAccess; ban any/as/ts-ignore/!/eval/silent catch; validate unknown at boundaries; discriminated unions, exhaustive checks; Result<T,E>, no throws across layers.
DESIGN: pure core, thin IO, smallest complete build; no TODO/mock/dead code/unjustified dependency; secrets only from env.
ERRORS: list failure modes; typed errors, user message + logged cause, timeouts, idempotent-only retries, fail-fast config.
TESTS: unit + integration + edge/empty/error/permission, fake time/network, cover acceptance examples.
GATE (non-negotiable): lint, tsc --noEmit, tests, prod build green; fix root cause, rerun until green, never relax rules/tests.
PROOF: run happy/error paths, check logs/diff; report commands, exit codes, test count/coverage, limits. Red = BLOCKED + exact error.
VARIANTS: API +contract/auth; UI +a11y/responsive states; CLI +exit codes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
