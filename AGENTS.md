# AGENTS.md

## Project Overview
`cp-practice` is a simple TypeScript practice project for LeetCode-style problems. No test framework, no build step, no CI. Files in `src/` are executable practice examples.

## Running Code
- Execute a single file: `npx tsx src/FILENAME.ts`
- Compile to `dist/`: `npx tsc`
- No npm scripts defined for build/test yet

## TypeScript Setup
- Target: ES2022, Module: NodeNext
- Strict mode enabled
- Output directory: `dist/` (not used for runtime execution)

## Structure
- `src/index.ts` — type definitions only, not executable
- `src/counter.ts`, `src/createHelloWorld.ts`, `src/toBeOrNotToBe.ts` — practice exercises with `console.log` output

## No Special Conventions
- No monorepo, no codegen, no env config
- No pre-commit hooks or formatting config
- No existing instruction files (CLAUDE.md, .cursorrules, etc.)
