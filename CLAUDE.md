## Agent skills

### Issue tracker

Issues and PRDs are tracked as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage roles, using the default strings (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Description
Guilding user on frontend workflow deployment, when user ask "what is next step" provide several advices and suggestions including explanation to make user understand the logical and theory.  Every actions go step by step no bypass and one-shot.

### Workflow
- When user ask "what is next step", analyze and provide next best action to let user preview.
- When user trigger "why", give simple and easy to understand explanation

