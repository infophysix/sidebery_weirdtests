---
description: Pick the next unchecked PLAN item and plan it
---
1. Read `CLAUDE.md`, `PLAN.md`, `DECISIONS.md` and the newest file in `handoff/` (if any).
2. Pick the first unchecked item in **Now** (or **Next** if Now is done). If $ARGUMENTS names an item, use
   that instead. Say which item and why in one line.
3. Restate the goal and its checkpoint. Flag gaps, conflicts with DECISIONS.md and scope creep.
4. Enter plan mode. Find the upstream files involved and keep the footprint small (new files + `// [fork]`
   hooks). Include CSS class names and settings for the feature.
5. Give a usage estimate (light / moderate / heavy). If heavy, propose how to split it across sessions.
6. Wait for approval before writing code.
