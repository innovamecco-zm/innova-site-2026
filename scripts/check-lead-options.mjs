// Fails the build if the contact form's "What do you need?" options and public/api/lead.php
// disagree. lead.php refuses (422) any option missing from its PIPELINES or TITLE_PREFIX table.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ts = fs.readFileSync(path.join(root, 'src/content/contact.ts'), 'utf8')
const php = fs.readFileSync(path.join(root, 'public/api/lead.php'), 'utf8')

// Options: every quoted string inside the `options: [...]` arrays of NEED_GROUPS.
const groups = ts.slice(ts.indexOf('NEED_GROUPS'), ts.indexOf('NEED_PRESETS'))
const options = [...groups.matchAll(/options:\s*\[([^\]]*)\]/g)].flatMap((m) =>
  [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]),
)
const presets = [...ts.slice(ts.indexOf('NEED_PRESETS')).matchAll(/:\s*'([^']+)'/g)].map((m) => m[1])

const phpKeys = (name) => {
  const block = php.slice(php.indexOf(`const ${name} = [`), php.indexOf('];', php.indexOf(`const ${name} = [`)))
  return new Set([...block.matchAll(/'([^']+)'\s*=>/g)].map((m) => m[1]))
}
const pipelines = phpKeys('PIPELINES')
const prefixes = phpKeys('TITLE_PREFIX')

const problems = []
for (const o of options) {
  if (!pipelines.has(o)) problems.push(`"${o}" is on the form but missing from lead.php PIPELINES (would 422)`)
  if (!prefixes.has(o)) problems.push(`"${o}" is on the form but missing from lead.php TITLE_PREFIX (would 422)`)
}
for (const k of pipelines) if (!options.includes(k)) problems.push(`lead.php PIPELINES has "${k}", which the form no longer offers`)
for (const k of prefixes) if (!options.includes(k)) problems.push(`lead.php TITLE_PREFIX has "${k}", which the form no longer offers`)
for (const p of presets) if (!options.includes(p)) problems.push(`?need= preset "${p}" is not a form option`)

if (problems.length) {
  console.error('Contact form / lead.php mismatch:\n  - ' + problems.join('\n  - '))
  process.exit(1)
}
console.log(`lead options ok: ${options.length} form options all accepted by lead.php (${options.join(' | ')})`)
