// Run manually with Node 20+ from the site root. Read only the two public text files.
import assert from 'node:assert/strict'
import {manifest, suites} from '../site/eta-rl.mjs'

const rosterUrl = manifest.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/')
const cardUrl = 'https://huggingface.co/OpenMOSS-Team/ETA-RL-27B/raw/e665f27da8660e6e1cd08e77fa85420795da91a5/README.md'
const [roster, card] = await Promise.all([rosterUrl, cardUrl].map(url => fetch(url)))
assert.ok(roster.ok && card.ok)
const {tasks, presets} = await roster.json()
const rows = (await card.text()).split('\n')
assert.equal(tasks.length, 438)
assert.equal(new Set(tasks.map(t => t.slot_idx)).size, 438)
assert(tasks.every(t => t.seeds.length === 5))
assert.deepEqual(presets.no_criteria, {...presets.default, expose_success_criteria: false})
assert.deepEqual(presets.raw_prompt, {...presets.no_criteria, raw_benchmark_prompt: true})

const harnesses = ['pi','codex','kimi_code','opencode','deepseek_harness']
const groups = ['libero', 'libero_pro', 'libero_pro2', 'robosuite', 'robotwin', 'robocasa']
for (const [i, [name, hits, episodes, counts]] of suites.entries()) {
  const group = tasks.filter(t => t.suite_tag.split(':')[0] === groups[i])
  const actual = harnesses.map(h => group.filter(t => t.harness === h).length)
  assert.deepEqual(actual, counts)
  assert.equal(group.length * 5, episodes)
  assert(rows.some(row => row.startsWith('| ' + name + ' ') && row.includes(`${hits} / ${episodes}`)))
  console.log(name, group.length, actual)
}
const sum = i => suites.reduce((total, row) => total + row[i], 0)
assert.equal(sum(1), 1736)
assert.equal(sum(2), 2190)
console.log('Episode mean', (100 * sum(1) / sum(2)).toFixed(2) + '%')
console.log('Suite mean', (100 * suites.reduce((n, r) => n + r[1] / r[2], 0) / suites.length).toFixed(2) + '%')
