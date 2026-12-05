# DECISIONS

Newest at the bottom. Format: decision — reason.

## Scoping (2026-12-05)
- **Keyboard focus is a gate, not a feature.** Spike it first; if it can't work on release Firefox, rethink
  before building the vim layer — every keyboard feature depends on it.
- **Modifying Firefox is allowed** (autoconfig, prefs) — the project is deliberately hacky. Prefer autoconfig
  over disabling `dom.disable_window_flip` globally — less security cost.
- **Losing focus** means Firefox moving focus out of Sidebery unasked; deliberate exits (click page, F6,
  Cmd+L) are fine — keeps the spike's pass/fail testable.
- **Normal mode on by default** — the point is fewer mouse trips.
- **Cursor is a highlight separate from the active tab** — lets you move without activating; Space/Enter act.
- **Relative numbers, blank on the cursor line** — like vim `relativenumber`; no number/id on the cursor line.
- **Pinned tabs only navigable when shown as titled rows at the top** — otherwise they aren't in the list's
  line order.
- **h/l switch panels; Alt+panel bindings stay** — vim tab keys (gt/gT) aren't in Brant's muscle memory.
- **Skip collapsed branches (setting, default on)** — Brant unfolds them manually when ready.
- **Insert-like mode for typing; Escape back to normal** — avoids keys leaking into inputs.
- **Throwaway tabs first among features** — most impact on daily routine. Focus type (`tt`) in Now, timed
  (`TT`) in Next.
- **Throwaways close for good**, but stay reopenable with `u` — safety net without keeping them around.
- **Timed throwaways count from last focus; children close with the parent (setting)** — alternative is no
  branching from throwaways, for people who prefer that.
- **Space keeps Sidebery open, Enter closes it.**
- **cc renames the title permanently.**
- **`:w`/`:wq` only in visual mode; fixed commands, no parser** — keeps scope small; a parser can come later.
- **Bookmarks: one root folder, auto subfolder per panel.**
- **Mockup throwaway icons before timed throwaways** — only feature where the visual is the question.
  No other design work needed before the first code task.
- **Every feature is styleable and configurable** — stable `fork-` CSS classes and a settings section.
- **Features in their own files; upstream touched minimally** — upstream is synced manually, never
  automatically, and small diffs make merges cheap.
- **Dev in Firefox Developer Edition; daily use on release via unlisted signing** — so pref/autoconfig work
  must be verified on release too.
- **Fork add-on ID is `sidebery-weirdtests@infophysix`** — needed to sign unlisted and to avoid colliding
  with upstream Sidebery. Never change it: AMO ties signed versions to it. Upstream's nightly script and
  `updates.json` keep the old ID and must not be run. A new ID means new extension storage, so export
  settings from upstream Sidebery (Settings → Help → Export) and import them into the fork.
- **Helper extension is a separate, later project** — not abandoned. Full toolbars need more than the
  WebExtension API.

## Fork identity (2026-12-05)
- **Fork versions add a 4th part to upstream's (`5.7.0.N`), in `src/manifest.json` only** — AMO needs a new
  version per signed upload; an upstream merge to 5.8.0 still sorts higher, then 5.8.0.1. `package.json`
  stays 3-part (npm semver rejects 4 parts).
- **Sign with `npm run sign` (`build/fork-sign.js`: bump 4th part, build, `web-ext sign --channel unlisted`), never
  `build/addon.js` nightly mode** — no hand-edited versions; nightly mode
  rewrites the version and belongs to upstream's update flow. Steps in `docs/fork-release.md`.
- **No `update_url`; updates are installed by hand** — fine for one user. Self-hosted `updates.json` can come
  later if it gets annoying.

## Open
- Long-hold detection for the new-tab key (Ideas).
- How `:w` bookmarks get reopened.
- `{`/`}` semantics.
