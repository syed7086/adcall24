# Workspace Guidelines — Adcall24

## Git Branching Rule (Mandatory)

Every new feature, content update, bug fix, or refactor **must** be implemented on a dedicated Git branch. **Do not make code or file changes directly on `main`.**

### Required Workflow
1. Before editing any file, check the active branch (`git branch --show-current`).
2. If currently on `main` (or another protected/default branch), create and switch to a new descriptive branch first:
   - Features: `feat/<short-kebab-description>`
   - Fixes: `fix/<short-kebab-description>`
   - Content/Copy: `content/<short-kebab-description>`
   - Docs/Config/Rules: `chore/<short-kebab-description>`
3. Keep all edits, commits, and verification scoped to that branch.
4. Never force-push or commit directly to `main`. Only merge into `main` when explicitly instructed by the user (prefer Pull Requests).
