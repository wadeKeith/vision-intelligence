import assert from 'node:assert/strict'
import {existsSync, readFileSync} from 'node:fs'
import {base} from './site/layout.mjs'

const text = file => readFileSync('dist/' + file, 'utf8')
const pages = [...text('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])

for (const page of pages) {
  const html = text(page.slice(base.length) + 'index.html')
  const other = page.startsWith(base + 'zh/') ? page.replace(base + 'zh/', base) : page.replace(base, base + 'zh/')
  assert(pages.includes(other) && html.includes(`href="${other}"`), `Missing translation for ${page}`)
  assert.equal(html.match(/<h1\b/g)?.length, 1, page)
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(ids).size, ids.length, `Duplicate anchor on ${page}`)
  for (const [,set] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const source of set.split(',')) {
      const url = new URL(source.trim().split(' ')[0], page)
      assert(existsSync('dist/' + url.href.slice(base.length)), `Missing image ${source}`)
    }
  }
  for (const [,ref] of html.matchAll(/(?:href|src|property="og:image" content)="([^"]+)"/g)) {
    const url = new URL(ref, page)
    if (!url.href.startsWith(base)) continue
    const file = url.pathname.slice(new URL(base).pathname.length) + (url.pathname.endsWith('/') ? 'index.html' : '')
    assert(existsSync('dist/' + file), `Missing ${ref} on ${page}`)
    if (url.hash && !file.endsWith('.pdf')) {
      assert(text(file).includes(`id="${url.hash.slice(1)}"`), `Missing target ${ref} on ${page}`)
    }
  }
}

const {depth, points} = JSON.parse(text('assets/experiment/insertion.json'))
assert.deepEqual([depth.stuck.length, depth.free.length, depth.seated.length], [96,96,192])
assert.deepEqual([points.length, ...[2,3].map(i => points.filter(p => p[i]).length)], [2048,175,679])

const scores = JSON.parse(text('assets/experiment/jepa.json'))
const rounds = Object.values(scores).flatMap(Object.values)
assert.equal(rounds.length, 9)
for (const r of rounds) {
  assert.equal(r.max_prediction_delta, 0)
  assert(r.cosine[0] > Math.max(r.cosine[1], r.cosine[2]))
  assert(r.seam[0] < Math.min(r.seam[1], r.seam[2]))
  assert(r.seam[0] === r.seam[3] && r.seam[0] === r.seam[4])
  assert(r.inner_seam[0] < Math.min(r.inner_seam[3], r.inner_seam[4]))
}
assert.equal(rounds.filter(r => r.cosine[0] > Math.max(r.cosine[3], r.cosine[4])).length, 7)
console.log(`Checked ${pages.length} pages, ${points.length} poses and ${rounds.length} JEPA puzzles.`)
