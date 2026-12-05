// [fork] Bump the 4th version part in src/manifest.json, build and sign unlisted on AMO.
// Usage: WEB_EXT_API_KEY=… WEB_EXT_API_SECRET=… npm run sign
import fs from 'node:fs'
import { execSync } from 'node:child_process'

const MANIFEST = './src/manifest.json'
const run = cmd => execSync(cmd, { stdio: 'inherit' })

if (!process.env.WEB_EXT_API_KEY || !process.env.WEB_EXT_API_SECRET) {
  console.error('Set WEB_EXT_API_KEY and WEB_EXT_API_SECRET first (see docs/fork-release.md).')
  process.exit(1)
}

// Edit the version line in place to keep the file's formatting.
const src = fs.readFileSync(MANIFEST, 'utf-8')
const versionRe = /"version":\s*"([\d.]+)"/
const match = versionRe.exec(src)
if (!match) {
  console.error(`No "version" found in ${MANIFEST}`)
  process.exit(1)
}
const parts = match[1].split('.').map(Number)
while (parts.length < 4) parts.push(0)
parts[3] += 1
const next = parts.join('.')
fs.writeFileSync(MANIFEST, src.replace(versionRe, `"version": "${next}"`))
console.log(`Version ${match[1]} -> ${next}`)

run('npm run build')
run('npx web-ext sign --channel unlisted --source-dir ./addon -a ./dist/ -i __tests__')

console.log(`\nSigned ${next}. Commit the bump:\n  git commit -am "chore: release ${next}"`)
