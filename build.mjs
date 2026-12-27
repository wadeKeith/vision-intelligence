import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { base, layout, locale } from './site/layout.mjs'
import { homepage } from './site/home.mjs'
import * as sampling from './site/balanced-sampling.mjs'
import * as jepa from './site/jepa.mjs'
import { guide } from './site/jepa-topic.mjs'
import * as eta from './site/eta-rl.mjs'
import * as kimi from './site/kimi-flash.mjs'
import * as loop from './site/glm-loop.mjs'
import * as video from './site/live-video.mjs'
import * as leaderboard from './site/leaderboard.mjs'
import * as worlds from './site/persistent-worlds.mjs'
import * as moe from './site/nested-moe.mjs'
import { collection, edition } from './site/series/index.mjs'
import { experiments } from './site/series/guide.mjs'
import { libraryBibTeX } from './site/references.mjs'
import * as websitebench from './site/websitebench.mjs'
import * as alienlab from './site/alienlab.mjs'

const posts = [websitebench, alienlab, ...edition, eta, kimi, loop, video, leaderboard, worlds, moe, sampling, jepa]
const urls = []
rmSync('dist', { recursive: true, force: true })
for (const dir of ['assets', 'papers']) cpSync(dir, 'dist/' + dir, {recursive: true})
mkdirSync('dist/references')
writeFileSync('dist/references/vi-lab.bib', libraryBibTeX())

function publish(ctx, page) {
  const destination = 'dist/' + ctx.dir
  if (page.bibliography) {
    const {file, bibtex} = page.bibliography
    if (!ctx.zh) writeFileSync('dist/' + file, bibtex)
    else if (readFileSync('dist/' + file, 'utf8') !== bibtex) throw new Error(`Bilingual reference mismatch: ${file}`)
  }
  if (ctx.zh && existsSync('assets/' + page.cover + '-zh.jpg')) page.cover += '-zh'
  mkdirSync(destination, {recursive: true})
  writeFileSync(destination + 'index.html', layout(ctx, page))
  urls.push(base + ctx.dir)
}

for (const zh of [false, true]) {
  const home = locale(zh, '')
  const entries = posts.map(post => post.meta(home.t))
  const articles = entries.map((entry, i) => {
    const ctx = locale(zh, entry.path)
    return {...entry, ...posts[i].render(ctx, entry, entries[(i + 1) % entries.length])}
  })
  const other = locale(!zh, '')
  const topic = locale(zh, 'topics/jepa/')
  const jepaGuide = guide(topic)
  publish(home, homepage(home, articles, posts.map(post => post.meta(other.t)), jepaGuide.minutes))
  const shelf = locale(zh, collection)
  publish(shelf, experiments(shelf, articles.filter(entry => entry.topic?.path === collection)))
  publish(topic, jepaGuide)
  for (const article of articles) publish(locale(zh, article.path), article)
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`)
console.log(`Built ${urls.length} pages.`)
