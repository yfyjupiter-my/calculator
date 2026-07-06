## Product Requirements Document: Frontend Calculator

**Author**: tkgoh228@gmail.com
**Date**: 2026-07-06
**Status**: Draft
**Stakeholders**: N/A (solo learning/portfolio project)

### 1. Executive Summary
A basic four-function calculator (add, subtract, multiply, divide) built as a frontend learning/portfolio project. The goal is a clean, correct, well-tested UI component that demonstrates solid frontend fundamentals — state management, keyboard input handling, and accessible UI — without framework or backend complexity.

### 2. Background & Context
This is a self-directed learning project intended to practice and showcase frontend engineering skills. A calculator is a well-understood problem domain, which makes it a good vehicle for demonstrating code quality, edge-case handling, and UI polish rather than novel product discovery. No prior implementation exists yet in this repo.

### 3. Objectives & Success Metrics

**Goals**:
1. Ship a working four-function calculator (add, subtract, multiply, divide) with a clean, responsive UI.
2. Handle standard edge cases correctly (division by zero, decimal input, chained operations, clear/reset).
3. Support both mouse/touch and keyboard input.
4. Produce code and UI polished enough to include in a portfolio.

**Non-Goals**:
1. Scientific functions (trig, log, exponents, memory registers) — explicitly out of scope for this phase.
2. Unit conversion, tip/loan calculators, or other specialized calculator variants.
3. Backend persistence, calculation history sync across devices, or user accounts.
4. Multi-language/localization support.

**Success Metrics**:
| Metric | Current | Target | Measurement |
|--------|---------|--------|-------------|
| Core arithmetic correctness | N/A | 100% pass on defined test cases | Unit tests covering all four operations + edge cases |
| Input methods supported | N/A | Mouse/touch + full keyboard support | Manual QA checklist |
| Visual/UX polish | N/A | Usable on mobile and desktop viewports | Manual responsive check at 3+ breakpoints |

### 4. Target Users & Segments
- **Primary**: The developer themself, using this as a portfolio artifact to demonstrate frontend skill to potential employers or collaborators.
- **Secondary**: Anyone who lands on the portfolio site and briefly tries the calculator — expects it to "just work" like a native OS calculator.

### 5. User Stories & Requirements

**P0 — Must Have**:
| # | User Story | Acceptance Criteria |
|---|-----------|-------------------|
| 1 | As a user, I can input numbers via on-screen buttons | Clicking digit buttons (0-9) appends to the current display value |
| 2 | As a user, I can perform add, subtract, multiply, and divide operations | Selecting an operator, then a second number, then "=" produces the correct result |
| 3 | As a user, I can clear the current entry or the whole calculation | A "C"/"AC" button resets display to 0 |
| 4 | As a user, I get a sensible result (not a crash) when dividing by zero | Displays an error state (e.g., "Error") instead of `Infinity`/`NaN`, and the calculator remains usable afterward |
| 5 | As a user, I can chain operations (e.g., 5 + 3 × 2) | Each operator press evaluates the pending operation before starting the next, consistent with standard calculator (not scientific/algebraic-precedence) behavior |
| 6 | As a user, I can enter decimal numbers | Pressing "." inserts a single decimal point; a second "." press in the same number is ignored |

**P1 — Should Have**:
| # | User Story | Acceptance Criteria | Status |
|---|-----------|-------------------|--------|
| 7 | As a user, I can use my keyboard to operate the calculator | Number keys, `+ - * /`, `Enter`/`=`, `Backspace`, and `Escape` (clear) all map to equivalent on-screen actions | ✅ Implemented in `themes.html` — global `keydown` listener fires directly, no click/focus on the calculator required first |
| 8 | As a user, I can see my current input clearly formatted | Large numbers display with thousands separators or scale/truncate to fit the display without overflow | ✅ Implemented — `formatNumber()` adds thousands separators, tabular-nums prevents jitter |
| 9 | As a user, I can undo my last digit entry | A "backspace"/"⌫" button removes the last entered digit | ✅ Implemented |

**P2 — Nice to Have / Future**:
| # | User Story | Acceptance Criteria |
|---|-----------|-------------------|
| 10 | As a user, I can see a running history of past calculations | A collapsible panel lists recent expressions and results |
| 11 | As a user, I can toggle light/dark theme | Theme toggle persists preference across page reloads |
| 12 | As a user, I can access scientific functions | Deferred to a future "scientific calculator" PRD — not scoped here |

### 6. Solution Overview
- Implementation as a single self-contained UI component (framework choice deferred to the implementation phase — no constraint specified).
- State managed via a simple state machine: tracks `currentValue`, `previousValue`, `pendingOperator`, and an `error` flag.
- Button grid layout: digits, decimal point, four operators, equals, clear/all-clear, and backspace.
- Keyboard event listener maps physical key presses to the same handlers used by on-screen buttons, so there is a single source of truth for calculator logic.
- Display component formats numbers for readability (truncation/scientific notation for very large or long-decimal results) and shows a distinct visual state on error (e.g., divide-by-zero).
- Unit tests cover the core reducer/state-machine logic independent of the UI, plus a smaller set of interaction tests for keyboard and click handling.

### 7. Open Questions
| Question | Owner | Deadline |
|----------|-------|----------|
| Which framework/stack will this be implemented in (plain JS, React, etc.)? | tkgoh228@gmail.com | Before implementation starts |
| Does standard "immediate execution" behavior (left-to-right, no operator precedence) match expectations, or is algebraic precedence desired? | tkgoh228@gmail.com | Before implementation starts |
| Where will this be hosted/embedded (standalone page vs. component within an existing portfolio site)? | tkgoh228@gmail.com | Before implementation starts |

### 8. Timeline & Phasing
- **Phase 1 (this PRD)**: Basic four-function calculator with P0 requirements, keyboard support (P1), and backspace (P1). No fixed deadline — self-paced learning project.
- **Phase 2 (future, separate PRD if pursued)**: History panel, theming, scientific functions (P2 items).
