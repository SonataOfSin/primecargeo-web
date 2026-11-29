# Workspace Guardrails & Design System Rules

Follow these rules in every session for this repository.

## 1. Context Discipline
- Never read `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `.next/`, `dist/`, `build/`, or `node_modules/`.
- Always use targeted grep/symbol search before reading files, and read only the needed line range.
- Never re-read a file already edited in the same turn.

## 2. Diff-First Edits
- Make surgical, minimal edits.
- Never rewrite a whole file when changing fewer than 30 lines.

## 3. Plan First
- For tasks touching 2+ files, output a 3–5 bullet file-change plan and wait for confirmation before editing.

## 4. Terminal Restraint
- Do not run builds or full test suites after minor CSS/copy edits.
- Stop and ask if a command fails twice with the same error.

## 5. UI & Design Taste
- Ban generic purple/indigo gradients, neon glows, heavy drop shadows, and default 3-column icon-card grids.
- Favor editorial Swiss-grid or varied bento layouts, crisp `1px` borders, strict 8px spacing alignment, and restrained `150–250ms` ease-out transitions.
- Use intentional typography pairing: distinct display font with tight `-0.03em` tracking + clean body font + tabular monospace.
- Avoid filler subtitles and fake testimonial carousels.
- Pull colors, spacing, borders, and transitions from `src/app/design-tokens.css` rather than arbitrary values.
