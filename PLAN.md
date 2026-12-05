# PLAN

Tiers: **Now** (in order) → **Next** → **Ideas** (unscoped). Tick items as they land.
Checkpoints are go/no-go points: stop and rethink if one fails.

**Usage estimate: heavy overall.** Sequence one feature or spike per session, start each with `/next`
(plan mode), end with `/wrapup`. Spikes are research-heavy; keep them time-boxed and write findings down
before building on them.

## Now
- [ ] **0. Fork identity** (light).
  - [x] Own gecko `id` (`sidebery-weirdtests@infophysix`) in `src/manifest.json` + settings-page debugger link.
  - [ ] Confirm `npm run dev` + `dev.run` work against Firefox Developer Edition.
  - [ ] Sign unlisted on AMO, install on release, import settings exported from upstream Sidebery.
- [ ] **1. SPIKE: keyboard focus** (heavy, gate). Goal: opening Sidebery puts keyboard focus in it without a
  click, and switching tabs doesn't take focus away.
  - "Losing focus" = Firefox moving keyboard focus out of Sidebery when Brant didn't ask. Leaving on
    purpose (clicking the page, F6, Cmd+L) doesn't count.
  - Try an autoconfig script (`mozilla.cfg`) to work around `dom.disable_window_flip` without turning it
    off globally. Compare against simply flipping the pref and record the security cost.
  - Research clashes between planned vim keys (`/`, `'`, `gg`, `:`, Space, h/l…) and Firefox's own
    shortcuts (quick find, etc.) and Sidebery's keybindings.
  - Must work on **release** Firefox, not just Developer Edition.
  - ✅ **Checkpoint:** written findings + a working proof on both builds. If it fails, stop and rethink the
    whole vim layer before building items 2–3.
- [ ] **2. Normal mode** (moderate–heavy), on by default.
  - j/k with counts, gg/G. Cursor is a highlight, separate from the active tab.
  - Relative numbers beside each tab, counting outward from the cursor; blank on the cursor line.
  - Pinned tabs join navigation only when `pinnedTabsPosition` is in-panel-top or global-top **and**
    `pinnedTabsList` (show titles) is on; otherwise skipped.
  - h/l switch panels. Existing Alt+panel bindings keep working.
  - Collapsed branches are skipped (setting, default on).
  - Typing contexts (search, rename) use an insert-like mode; Escape returns to normal mode.
  - Settings section + `fork-vim-*` CSS classes.
  - ✅ **Checkpoint:** daily-drive it for a few days before item 3.
- [ ] **3. Throwaway tabs, focus type** (moderate). `tt` opens a tab that closes for good once it loses
  focus. Distinct icon. Shows up in closed tabs so `u` (Next) can restore it.

## Next
- [ ] **Quick mockup of throwaway icons + countdown** (light) before building timed throwaways.
- [ ] **Timed throwaways** `TT`: countdown from last focus, icon shows minutes left. Children close with the
  parent (setting; alternative: tabs opened from throwaways don't branch). Timer respects focus on parent
  and children.
- [ ] **Space / Enter**: Space activates the cursor tab and keeps Sidebery open; Enter activates and closes
  Sidebery. Optional setting: pop Sidebery's tab preview out to the side of the cursor.
- [ ] **cc** renames the tab title permanently. **/** searches.
- [ ] **u** reopens closed tabs, including throwaways.
- [ ] **Visual mode** `Shift+V`: extends selection with j/k. `:w` saves selection to bookmarks, `:wq` saves
  then closes. Only valid in visual mode. Bookmarks go to one root folder with an auto-created subfolder
  per panel. A few fixed commands, no command parser.
- [ ] **Operators**: dd, x (unload), yy/p, marks (`m` / `'`), dot repeat, counts everywhere.

## Ideas (unscoped, triage before promoting)
- `{` / `}` jump between folds and groups (needs workshopping).
- Lock a tab or group: can be unloaded, not moved or closed; refuses dd.
- Separate groups from orphan tabs: groups on top, a divider, loose tabs below.
- Reopen tabs saved to bookmarks via `:w` (TBD).
- Match the Firefox theme's colours (check what Sidebery already does first).
- New-tab key: short press opens Sidebery and refocuses the page; long hold shows where the tab will land,
  Escape cancels and hides Sidebery. *Spike: long-press detection on a Firefox command.*
- Panel picker for links opened by external apps.
- Detach proof of concept: tabs/windows outside Sidebery's management.
- **Helper extension** (separate project, later): toolbar or address-bar buttons with panel/tab info and
  counts (active, unloaded), numbered pinned-tab favicons (optional names) to switch without opening
  Sidebery, mirrored Sidebery context menus, Firefox CPU/GPU/memory with click-through (needs native
  messaging), a slimmer Sidebery view showing only the current panel's tabs and buttons, an animated cat.
  Note: a full-width toolbar isn't possible from an extension alone; expect autoconfig/userChrome hacks.
