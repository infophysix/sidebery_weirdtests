# Fork release runbook

How to run the fork in Firefox Developer Edition, sign it unlisted on AMO and install it on release Firefox.
Commands are for macOS, run from the repo root.

## A. Dev loop (Developer Edition)

```bash
npm install
```

```bash
npm run dev
```

In a second terminal:

```bash
npm run dev.run -- "/Applications/Firefox Developer Edition.app/Contents/MacOS/firefox"
```

Pass if:
- The sidebar opens in a profile under `build/profile-firefox`.
- `about:debugging#/runtime/this-firefox` lists `sidebery-weirdtests@infophysix`.
- Editing a file under `src/` rebuilds and reloads the add-on.

## B. Sign unlisted

1. Get API credentials: https://addons.mozilla.org/developers/addon/api/key/ (JWT issuer + JWT secret).
2. Bump the 4th version part in `src/manifest.json` (`5.7.0.1` → `5.7.0.2` …). AMO refuses a version it has
   already signed. Leave `package.json` alone.
3. Put the keys in the shell only. Never commit them. A leading space keeps them out of zsh history if
   `HIST_IGNORE_SPACE` is set.

```bash
 export WEB_EXT_API_KEY='user:…' WEB_EXT_API_SECRET='…'
```

```bash
npm run build
```

```bash
npx web-ext sign --channel unlisted --source-dir ./addon -a ./dist/ -i __tests__
```

The signed `.xpi` lands in `dist/`.

Don't use `build/addon.js` nightly signing. It rewrites the version and belongs to upstream's
nightly/`updates.json` flow (see DECISIONS.md).

If AMO asks for source code (the add-on is bundled):

```bash
git archive --format=zip -o dist/source.zip HEAD
```

```bash
npx web-ext sign --channel unlisted --source-dir ./addon -a ./dist/ -i __tests__ --upload-source-code dist/source.zip
```

## C. Release Firefox

1. Check that the Firefox version (Firefox → About Firefox) is at least `strict_min_version` in
   `src/manifest.json` (currently 153).
2. Upstream Sidebery: Settings → Help → Export (tick everything), then disable upstream in `about:addons`. The
   two would fight over the sidebar.
3. Install the fork: `about:addons` → gear → Install Add-on From File → `dist/*.xpi`.
4. Fork: Settings → Help → Import the exported file. Check panels, containers, styles and keybindings.

Updates are manual. There's no `update_url`, so repeat B and C.3 for each new build.
