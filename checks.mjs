import assert from 'node:assert/strict'
import {existsSync, readFileSync} from 'node:fs'
import {base, locale} from './site/layout.mjs'
import {collection, edition} from './site/series/index.mjs'
import {suites} from './site/eta-rl.mjs'
import {readingMinutes} from './site/reading.mjs'
import {meta as boxOffice, tiers} from './site/websitebench.mjs'
import {meta as pendulum, observations} from './site/alienlab.mjs'

assert.equal(readingMinutes('', '<p>Short article</p>'), 1)
assert.equal(readingMinutes('', `<p>${'word '.repeat(200)}</p>`), 1)
assert.equal(readingMinutes('', `<p>${'字'.repeat(350)}</p>`), 1)
assert.equal(readingMinutes('A lead', `<p>${'字'.repeat(175)}${'word '.repeat(100)}</p>`), 2)
assert.equal(readingMinutes('', `<p>${'word '.repeat(150)}</p><figure><button>${'test '.repeat(300)}</button></figure>`), 1)
assert.equal(readingMinutes('', `<p>${'word '.repeat(150)}</p><figure><svg><text>${'label '.repeat(300)}</text></svg><figcaption>One chart</figcaption></figure>`), 2)

const text = file => readFileSync('dist/' + file, 'utf8')
const pages = [...text('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
assert.equal(new Set(pages).size, pages.length, 'Duplicate page in sitemap')
const library = new Set(text('references/vi-lab.bib').trim().split('\n\n'))

function checkReferences(html, page) {
  assert(!html.includes('[@'), `Unresolved citation on ${page}`)
  const [article, list] = html.split('<section id="references"')
  assert(list, `Missing references on ${page}`)
  const markers = [...article.matchAll(/class="ref-mark" id="cite-(\d+)-(\d+)" href="#ref-(\d+)"/g)]
  const items = [...list.matchAll(/<li id="ref-(\d+)" data-key="([^"]+)">/g)]
  assert(items.length > 0, page)
  assert.equal(new Set(items.map(m => m[2])).size, items.length, page)
  const order = [...new Set(markers.map(m => m[1]))]
  assert.deepEqual(order, items.map((_,i) => String(i+1)), `Citation order on ${page}`)
  for (const [,n,,target] of markers) assert.equal(n, target, page)
  for (const [i, [,n]] of items.entries()) {
    assert.equal(Number(n), i+1, page)
    assert(article.includes(`id="cite-${n}-1"`) && list.includes(`href="#cite-${n}-1"`), page)
  }
  const file = list.match(/href="[^"]*?(references\/[^"]+\.bib)" download/)?.[1]
  assert(file, `No BibTeX download on ${page}`)
  const bib = text(file)
  for (const record of bib.trim().split('\n\n')) {
    assert(library.has(record), `Reference missing from site library for ${page}`)
    assert(record.includes('  author = {') && record.includes('  title = {') && record.includes('  url = {https://'), file)
    assert(!record.includes('undefined'), file)
  }
  const keys = [...bib.matchAll(/^@\w+\{([^,]+),/gm)].map(m => m[1])
  assert.deepEqual(keys, items.map(m => m[2]), `BibTeX entries on ${page}`)
  const embedded = [...list.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)].map(m =>
    m[1].replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&'))
  assert.equal(embedded.join('\n\n') + '\n', bib, `Inline BibTeX on ${page}`)
}

for (const page of pages) {
  const html = text(page.slice(base.length) + 'index.html')
  if (/^(zh\/)?(blog\/|topics\/jepa\/)/.test(page.slice(base.length))) checkReferences(html, page)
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

function duration(html) {
  const match = html.match(/<time class="read-time" datetime="PT([1-9]\d*)M"[^>]*>(.*?)<\/time>/)
  assert(match, 'Missing reading time')
  return [match[1], match[2].replace(/<[^>]+>/g, '')]
}

for (const page of pages.filter(url => url.startsWith(base + 'blog/'))) {
  const path = page.slice(base.length) + 'index.html'
  const anchors = file => [...text(file).matchAll(/<(?:section|figure) [^>]*?id="([^"]+)"/g)].map(m => m[1])
  assert.deepEqual(anchors(path), anchors('zh/' + path), `Bilingual figure mismatch on ${page}`)
  for (const dir of ['', 'zh/']) {
    const post = text(dir + path)
    const [mins, label] = duration(post)
    assert.equal(label, dir ? `约 ${mins} 分钟读完` : `${mins} min read`)
    const card = text(dir + 'index.html').split(`href="${page.slice(base.length)}"`)[1].split('</article>')[0]
    assert.deepEqual(duration(card), [mins, label], `Reading time differs on homepage for ${dir}${path}`)
  }
}

assert.equal(edition.length, 50, 'Incomplete collection')
for (const zh of [false, true]) {
  const {t, dir} = locale(zh, '')
  const stories = edition.map(item => item.meta(t))
  const guide = text(dir + collection + 'index.html')
  const home = text(dir + 'index.html')
  for (const meta of [boxOffice, pendulum]) {
    const post = meta(t)
    const page = text(dir + post.path + 'index.html')
    assert(home.includes(`href="${post.path}#${post.demo.id}"`), post.path)
    assert(page.includes(`assets/${post.cover}${zh ? '-zh' : ''}.jpg`), post.path)
    assert(page.includes(`assets/${post.script}.js`) && post.alt && post.idea, post.path)
    assert(page.includes('id="insight"') && page.includes('id="takeaway"'), post.path)
    const figures = page.match(/<figure\b[^>]*class="experiment\b.*?<\/figure>/gs) || []
    assert(figures.length >= 2 && figures.every(fig => /<(button|input)\b/.test(fig)), post.path)
  }
  assert.deepEqual(duration(home.split('class="topic-link" href="topics/jepa/"')[1]), duration(text(dir + 'topics/jepa/index.html')))
  assert.equal(guide.match(/<li class="digest"/g)?.length, stories.length)
  assert.equal(new Set(stories.map(p => p.title)).size, stories.length, 'Duplicate title')
  assert.equal(new Set(stories.map(p => p.script)).size, stories.length, 'Duplicate experiment')
  for (const post of stories) {
    const path = dir + post.path
    const page = text(path + 'index.html')
    const item = guide.split(`<li class="digest" id="${post.image}">`)[1].split('</li>')[0]
    assert.deepEqual(duration(item), duration(page), `Reading time differs in guide for ${path}`)
    const body = page.split('<div class="prose">')[1].split('</article>')[0]
    assert(home.includes(`href="${post.path}"`), path)
    for (const id of [post.demo.id,'insight','takeaway']) {
      assert(guide.includes(`href="../../${post.path}#${id}"`), `Missing guide link to ${path}#${id}`)
    }
    assert(body.includes('id="insight"') && body.includes('id="takeaway"'), path)
    assert(body.includes('<a href="https://'), `Missing reference on ${path}`)
    const figures = body.match(/<figure\b.*?<\/figure>/gs) || []
    assert(figures.length >= 2, `Missing illustration on ${path}`)
    const interactive = figures.find(fig => fig.includes(`id="${post.demo.id}"`))
    assert(interactive && /<(?:button|select|input)\b/.test(interactive), `Missing control on ${path}`)
    assert(post.alt && post.idea && page.includes(`assets/${post.script}.js`), path)
    assert(page.includes(`assets/${post.cover}${zh ? '-zh' : ''}.jpg`), `Missing localized preview on ${path}`)
  }
}

// Recompute WebsiteBench v1 from rounded tier rates. AlienLab v1 Table 2 uses distinct metrics.
const tests = tiers.reduce((sum,r) => sum + r.count, 0)
assert.equal(tests, 46916)
assert.equal((tiers.reduce((sum,r) => sum + r.count*r.rate,0)/tests).toFixed(1), '26.1')
assert.equal((tiers.reduce((sum,r) => sum + r.rate,0)/tiers.length).toFixed(1), '42.9')
assert.deepEqual(observations.slice(0,2), [['GPT-6.3-Astra',97.5,90.1,80.2],['GPT-6.2-Astra',97.6,88.1,76.4]])

const hits = suites.reduce((sum, row) => sum + row[1], 0)
const episodes = suites.reduce((sum, row) => sum + row[2], 0)
for (const [, , total, counts] of suites) assert.equal(5 * counts.reduce((a,b) => a+b, 0), total)
assert.deepEqual([hits, episodes], [1736, 2190])
assert.equal((100 * hits / episodes).toFixed(2), '79.27')
assert.equal((100 * suites.reduce((n,r) => n + r[1]/r[2], 0) / suites.length).toFixed(2), '75.93')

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
console.log(`Checked ${pages.length} pages, ${episodes} episodes, ${points.length} poses and ${rounds.length} JEPA puzzles.`)
