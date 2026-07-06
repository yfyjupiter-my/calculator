# Tasks: Frontend Calculator

Source: `finalize.md` (Frontend Calculator PRD, finalized 2026-07-06)
Base to build on: `themes.html` (currently left-to-right immediate execution — no precedence yet)

Phasing follows PRD §8:
- **Phase 1** = this PRD's scope (P0 + carried-forward P1 items). Broken into subtasks below.
- **Phase 2** = explicitly future/out of scope (history panel, theme persistence, scientific functions) — listed at the bottom for reference only, not to be implemented now.

---

## Phase 1 — Basic Four-Function Calculator (current scope)

### 1. Core evaluation engine
- [x] 1.1 Replace the current two-operand reducer (`state.current` / `previous` / `operator`, immediate-execution `equals()`) with an expression model that can defer evaluation — e.g. a flat token list of numbers/operators built up as the user types.
- [x] 1.2 Implement a precedence-aware evaluator: two-pass reduce (collapse all `×`/`÷` left-to-right first, then collapse remaining `+`/`-`), or an equivalent shunting-yard approach.
- [x] 1.3 Confirm precedence case from the PRD passes: `5 + 3 × 2 = 11` (not 16). *(confirmed in-browser by user, 2026-07-06)*

### 2. Wire UI to the new engine
- [x] 2.1 Update digit/decimal/operator/backspace/clear/equals handlers in `themes.html` to read from and write to the new token-list state instead of the old two-operand fields.
- [x] 2.2 Preserve existing behavior that already works: keyboard mapping, `formatNumber()` thousands separators, backspace — these should not regress. *(confirmed in-browser by user, 2026-07-06 — chained precedence calc, mid-expression backspace)*
- [x] 2.3 Re-verify the decimal guard (a second `.` in the same number segment is ignored) still holds under the new model. *(confirmed in-browser by user, 2026-07-06)*

### 3. Error handling
- [x] 3.1 Divide-by-zero produces an `Error` display state (not `Infinity`/`NaN`) and any next digit/clear press recovers the calculator to a usable state. *(confirmed in-browser by user, 2026-07-06)*
- [x] 3.2 Confirm other non-finite results (e.g. overflow) also route through the same error state rather than leaking raw JS values. *(engine fix: `evaluate()` throws `NON_FINITE` on any non-finite result — `calculator.js:59-62`; confirmed in-browser by user, 2026-07-06)*

### 4. Automated tests
- [x] 4.1 Unit tests for the evaluator, independent of the DOM: all four operations, chained operations, precedence cases, divide-by-zero, decimal inputs. *(node:test — `calculator.test.js`, 7 tests green via `node --test`, 2026-07-06)*
- [x] 4.2 Interaction tests for keyboard input and click input hitting the same handler path (single source of truth check). *(node:test — `app.test.js`, zero-dep DOM stub loads real app.js listeners; 3 tests green, 2026-07-06)*

### 5. Manual QA
- [x] 5.1 Responsive check. Note: `styles.css` has **no width breakpoints** — layout is fluid (`.calc` is `width:100%; max-width:360px`, 20px body gutter). *(confirmed in-browser by user, 2026-07-06)*
  - [x] **320px** (iPhone SE) — card shrinks to ~280px, tightest case. No button-row clipping, gaps, or display overflow.
  - [x] **~400px** — card at/near its 360px cap; transition clean.
  - [x] **≥768px** (tablet/desktop) — card pinned at 360px, centered, no stretch, even gutters. *(tablet and desktop identical — no layout switch above ~400px)*
- [x] 5.2 Keyboard-only pass: digits, `+ - * /`, `Enter`/`=`, `Backspace`, `Escape`. *(confirmed in-browser by user, 2026-07-06)*
- [x] 5.3 Mouse/touch-only pass over the same operations. *(confirmed in-browser by user, 2026-07-06)*

### 6. Ship as standalone page
- [x] 6.1 Decide whether the shipped page keeps the theme-switcher/playground chrome from `themes.html` or ships a single fixed theme. *(decision by user, 2026-07-06: ship the single fixed Neumorphism theme in `styles.css`; no switcher. `themes.html` stays a dev-only playground, not shipped.)*
- [x] 6.2 Finalize as a standalone page per PRD §6 (no framework, no build step, not embedded in a larger site). *(ship bundle = `index.html` + `calculator.js` + `app.js` + `styles.css`; vanilla, no build; title/h1 renamed "Calculator Playground" → "Calculator"; tests 10/10 green. Known trait: Google Fonts loaded externally with a system-font fallback, so the page degrades gracefully offline.)*

---

## Phase 2 — Future (separate PRD, not in current scope)
- [ ] History panel (collapsible, lists recent expressions/results)
- [ ] Theme toggle persistence across reloads (partially present in `themes.html` via `localStorage`, but scoped to the playground demo, not this PRD)
- [ ] Scientific functions — deferred entirely to a future "scientific calculator" PRD
