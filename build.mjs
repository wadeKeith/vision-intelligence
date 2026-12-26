import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { base, layout, locale } from './site/layout.mjs'
import { homepage } from './site/home.mjs'
import * as sampling from './site/balanced-sampling.mjs'
import * as jepa from './site/jepa.mjs'
import { guide } from './site/jepa-topic.mjs'

const posts = [sampling, jepa]
const urls = []
rmSync('dist', { recursive: true, force: true })
for (const dir of ['assets', 'papers']) cpSync(dir, 'dist/' + dir, {recursive: true})

function publish(ctx, page) {
  const destination = 'dist/' + ctx.dir
  mkdirSync(destination, {recursive: true})
  writeFileSync(destination + 'index.html', layout(ctx, page))
  urls.push(base + ctx.dir)
}

for (const zh of [false, true]) {
  const home = locale(zh, '')
  const entries = posts.map(post => post.meta(home.t))
  publish(home, homepage(home, entries))
  const topic = locale(zh, 'topics/jepa/')
  publish(topic, guide(topic))
  for (const [i, post] of posts.entries()) {
    const ctx = locale(zh, entries[i].path)
    publish(ctx, {...entries[i], content: post.render(ctx, entries[i], entries[(i + 1) % entries.length])})
  }
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`)
console.log(`Built ${urls.length} pages.`)
