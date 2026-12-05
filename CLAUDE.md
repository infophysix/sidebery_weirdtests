# CLAUDE.md

Personal fork of Sidebery (Firefox tab-tree sidebar) adding vim-style keyboard control,
throwaway tabs and, later, a helper extension. Hacky is fine; keyboard focus is the dealbreaker.
Owner: Brant. Plan lives in `PLAN.md`, decisions in `DECISIONS.md`.

## Session routine
- **Start:** read `PLAN.md`, `DECISIONS.md` and the newest note in `handoff/`. Use plan mode before building.
  `/next` does this.
- **End of a feature or spike:** update `PLAN.md` (tick items, re-tier) and `DECISIONS.md`, write a handoff
  note. `/wrapup` does this.
- One feature or spike per session.
- If Brant repeats the same instruction twice, propose turning it into a skill.

## Working with Brant
- Treat his notes as raw and unvalidated. Restate the goal before analysing.
- Push back plainly on over-engineering, scope creep and polishing low-value details ("let's step back...").
  If he's set on a reasonable approach, raise the concern once and move on. Hold firm on real risks.
- For procedural tasks Brant must do by hand (Firefox setup, signing, prefs), ask up front whether he wants
  a walkthrough. Prefer CLI commands he can paste (he's on macOS).
- New ideas get triaged into a `PLAN.md` tier; flag conflicts with existing decisions.
- One-line usage nudges, no lectures: long session → handoff note and fresh start; big or multi-file task
  → plan mode; heavy model on routine work → say so; unrelated topic → fresh session.

## Standing rules for code
- **Minimal upstream footprint.** New features live in their own files (e.g. `src/services/vim.fg.ts`,
  `src/services/throwaway.fg.ts`, `src/sidebar/components/vim.*.vue`). Upstream files get small, commented
  hook calls only, marked `// [fork]`. Upstream is merged manually, never automatically.
- **Styleable.** Every visible element gets stable CSS class names (prefix `fork-` / data attributes) so it
  can be restyled from Sidebery's Styles editor. Use CSS variables for colours and sizes.
- **Configurable.** Each feature gets a settings section where it makes sense: defaults in
  `src/defaults/settings.ts`, types in `src/types/settings.ts`, UI in `src/page.setup/components/settings.*.vue`.
- Don't change source code a task didn't ask for.

## Build and test
- `npm install`, `npm run dev` (watch build into `addon/`), `npm run dev.run -- <path-to-firefox>` launches
  a profile in `build/profile-*`. `npm run lint`, `npm test` (vitest).
- Develop and test in **Firefox Developer Edition**. Daily use is **release Firefox** with the add-on
  signed unlisted via AMO, so anything that needs a pref or autoconfig must also be verified on release.
- Keyboard entry point today: `onDocumentKeydown` in `src/sidebar/sidebar.vue`; Firefox-level shortcuts in
  `src/services/keybindings.fg.ts` and `manifest.json` `commands`.
