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
- [ ] 3.1 Divide-by-zero produces an `Error` display state (not `Infinity`/`NaN`) and any next digit/clear press recovers the calculator to a usable state.
- [ ] 3.2 Confirm other non-finite results (e.g. overflow) also route through the same error state rather than leaking raw JS values.

### 4. Automated tests
- [ ] 4.1 Unit tests for the evaluator, independent of the DOM: all four operations, chained operations, precedence cases, divide-by-zero, decimal inputs.
- [ ] 4.2 Interaction tests for keyboard input and click input hitting the same handler path (single source of truth check).

### 5. Manual QA
- [ ] 5.1 Responsive check at 3+ breakpoints (mobile, tablet, desktop).
- [ ] 5.2 Keyboard-only pass: digits, `+ - * /`, `Enter`/`=`, `Backspace`, `Escape`.
- [ ] 5.3 Mouse/touch-only pass over the same operations.

### 6. Ship as standalone page
- [ ] 6.1 Decide whether the shipped page keeps the theme-switcher/playground chrome from `themes.html` or ships a single fixed theme (confirm with user — PRD doesn't resolve this explicitly).
- [ ] 6.2 Finalize as a standalone page per PRD §6 (no framework, no build step, not embedded in a larger site).

---

## Phase 2 — Future (separate PRD, not in current scope)
- [ ] History panel (collapsible, lists recent expressions/results)
- [ ] Theme toggle persistence across reloads (partially present in `themes.html` via `localStorage`, but scoped to the playground demo, not this PRD)
- [ ] Scientific functions — deferred entirely to a future "scientific calculator" PRD
