import {readFileSync} from 'node:fs'

const catalog = JSON.parse(readFileSync(new URL('./references.json', import.meta.url), 'utf8'))
const sources = new Map()
for (const [key, ref] of Object.entries(catalog)) {
  for (const url of [ref.url, ...(ref.aliases || [])]) {
    if (sources.has(url)) throw new Error(`Duplicate reference URL: ${url}`)
    sources.set(url, key)
  }
}

const types = {
  conference: ['Conference paper', '会议论文'], journal: ['Journal article', '期刊论文'],
  preprint: ['Preprint', '预印本'], report: ['Technical report', '技术报告'],
  model: ['Model', '模型资料'], documentation: ['Documentation', '技术文档'],
  dataset: ['Data', '数据集'], software: ['Software', '软件与代码'],
  post: ['Post', '网络文章'], web: ['Web page', '网页'], video: ['Video', '视频']
}

const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const displayDate = date => !date ? 'n.d.' : date.length === 4 ? date :
  new Intl.DateTimeFormat('en-US', {day:date.length === 10 ? 'numeric' : undefined, month:'short', year:'numeric', timeZone:'UTC'}).format(new Date(date))
const version = ref => ref.version?.replace(/\b[0-9a-f]{40}\b/g, hash => hash.slice(0,12))

function authors(names) {
  const short = names.map(name => {
    if (name.startsWith('{')) return name.slice(1, -1)
    const [family, given, suffix] = name.split(', ')
    if (!given) return family
    const initials = given.split(/\s+/).map(part => part.split('-').map(s => s[0] + '.').join('-'))
    return [initials.join(' '), family, suffix].filter(Boolean).join(' ')
  })
  if (short.length > 6) return short[0] + ' et al.'
  return new Intl.ListFormat('en', {type:'conjunction'}).format(short)
}

function line(ref) {
  const fields = [ref.volume && 'vol. ' + ref.volume, ref.issue && 'no. ' + ref.issue,
    ref.pages && 'pp. ' + ref.pages, ref.number, version(ref), displayDate(ref.date)].filter(Boolean).map(escape)
  if (ref.venue) fields.unshift((ref.type === 'conference' ? 'in ' : '') + `<i>${escape(ref.venue)}</i>`)
  else if (ref.publisher) fields.unshift(escape(ref.publisher))
  const end = /[.?!]$/.test(ref.title) ? '' : ','
  const text = `${escape(authors(ref.authors))}, <a class="ref-title" href="${escape(ref.url)}">“${escape(ref.title)}${end}”</a> ${fields.join(', ')}`
  const details = []
  if (ref.arxiv) details.push(`<a href="https://arxiv.org/abs/${ref.arxiv}">arXiv:${ref.arxiv}</a>`)
  if (ref.revised) details.push('revised ' + displayDate(ref.revised))
  if (ref.doi) details.push(`<a href="https://doi.org/${ref.doi}">doi:${ref.doi}</a>`)
  if (ref.accessed) details.push('accessed ' + displayDate(ref.accessed))
  return text + (details.length ? ', ' + details.join(', ') : '') + (details.length || ref.date ? '.' : '')
}

// Classic BibTeX abbreviates names byte by byte. Protect accents and math in exports only.
const accents = {'\u0301':"'", '\u0300':'`', '\u0302':'^', '\u0308':'"', '\u030b':'H', '\u0327':'c', '\u0306':'u'}
const math = {'π₀.₅':'\\pi_{0.5}', 'π₁':'\\pi_1', 'π':'\\pi', 'η₀':'\\eta_0', 'τ':'\\tau', '₁₃₈':'{}_{138}'}
function tex(value) {
  return String(value).replace(/[%&#_$]/g, symbol => '\\' + symbol)
    .normalize('NFD').replace(/([A-Za-z])(\p{M})/gu, (s, letter, mark) =>
      accents[mark] ? '{\\' + accents[mark] + '{' + letter + '}}' : s)
    .replaceAll('ø', '{\\o}').replaceAll('’', "'").replaceAll('“', "``").replaceAll('”', "''")
    .replaceAll('—', '---').replaceAll('–', '--').replaceAll('·', '-')
    .replace(/π₀\.₅|π₁|π|η₀|τ|₁₃₈/g, symbol => '{\\ensuremath{' + math[symbol] + '}}')
}
function bibtex(key, ref) {
  const type = ({conference:'inproceedings', journal:'article', report:'techreport'})[ref.type] || 'misc'
  const note = [ref.type === 'preprint' && !ref.arxiv ? 'Preprint' : null, ref.number,
    ref.version, ref.revised && 'Revised ' + ref.revised, ref.accessed && 'Accessed ' + ref.accessed].filter(Boolean)
  const fields = {
    author: ref.authors.map(tex).join(' and '),
    title: `{${tex(ref.title)}}`,
    booktitle: type === 'inproceedings' && tex(ref.venue),
    journal: type === 'article' && tex(ref.venue),
    institution: type === 'techreport' && tex(ref.publisher),
    howpublished: type === 'misc' && (ref.arxiv ? 'arXiv:' + ref.arxiv : tex(ref.publisher)),
    year: ref.date?.slice(0,4), date: ref.date?.length >= 7 && ref.date,
    volume: ref.volume, number: ref.issue, eid: ref.number?.replace('Art. no. ', ''), pages: ref.pages?.replace('–','--'),
    doi: ref.doi, archivePrefix: ref.arxiv && 'arXiv', eprint: ref.arxiv,
    url: ref.url, urldate: ref.accessed, note: tex(note.join('. '))
  }
  const lines = Object.entries(fields).filter(([,v]) => v).map(([k,v]) => `  ${k} = {${v}}`)
  return `@${type}{${key},\n${lines.join(',\n')}\n}`
}

export function libraryBibTeX() {
  return Object.entries(catalog).map(([key,ref]) => bibtex(key,ref)).join('\n\n') + '\n'
}

// A table, PDF page and abstract of the same version share a bibliographic record.
function sourceKey(url) {
  const arxiv = url.match(/^https:\/\/arxiv\.org\/(?:abs|pdf|html)\/(\d{4}\.\d{4,5})(v\d+)?(?:\.pdf)?(?:#.*)?$/)
  if (arxiv) {
    const key = 'arxiv' + arxiv[1].replace('.', '')
    if (arxiv[2] && catalog[key]?.arxiv !== arxiv[1] + arxiv[2]) throw new Error(`arXiv version mismatch: ${url}`)
    return key
  }
  return sources.get(url) || sources.get(url.split('#')[0])
}

export function references(ctx, body, intro = '') {
  const {t, icon, root, path} = ctx
  const entries = new Map()
  const file = 'references/' + path.slice(0, -1).replace('/', '-') + '.bib'
  function cite(key) {
    const ref = catalog[key]
    if (!ref) throw new Error(`Unknown citation ${key} in ${path}`)
    if (!entries.has(key)) entries.set(key, {n:entries.size + 1, key, ref, count:0, bib:bibtex(key,ref)})
    const item = entries.get(key)
    const label = t('Reference ', '参考文献 ') + item.n
    return `<a role="doc-biblioref" class="ref-mark" id="cite-${item.n}-${++item.count}" href="#ref-${item.n}" aria-label="${label}" title="${escape(ref.title)}">[${item.n}]</a>`
  }
  function annotate(html) {
    return html.replace(/<a\b[^>]*?href="([^"]+)"[^>]*>[\s\S]*?<\/a>|\[@([\w.-]+)\]/g, (match, href, key) => {
      if (key) return cite(key.includes('.') ? 'arxiv' + key.replace('.', '') : key)
      if (match.includes('data-cue=') || match.includes('class="play-film"')) return match
      const url = href.startsWith(root + 'papers/') ? 'https://yincheng429.cn/vision-intelligence/' + href.slice(root.length) : href
      if (!url.startsWith('https://')) return match
      const id = sourceKey(url.replaceAll('&amp;', '&'))
      if (!id) throw new Error(`Uncatalogued source in ${path}: ${url}`)
      const marker = cite(id)
      if (match.includes('class="pill"') || match.includes('class="plain-link"')) return `<span class="ref-pair">${match}${marker}</span>`
      return match + marker
    })
  }
  const heading = annotate(intro)
  const annotated = annotate(body)
  if (!entries.size) throw new Error(`Missing references on ${path}`)
  const works = [...entries.values()]
  const title = t('References','参考文献')
  const section = `<section id="references" class="references" role="doc-bibliography" aria-labelledby="references-title">
    <div class="ref-heading"${path === 'blog/balanced-sampling/' ? ' id="paper"' : ''}>
      <h2 id="references-title">${title}</h2>
      <a href="${root + file}" download>${t('Download BibTeX','下载 BibTeX')} ${icon('arrow','down')}</a>
    </div>
    <ol role="list">${works.map(({n,key,ref,bib}) => `<li id="ref-${n}" data-key="${key}">
      <b class="ref-index">[${n}]</b>
      <div>
        <p class="ref-desc" lang="en">${line(ref)}</p>
        <div class="ref-links">
          <span>${t(...types[ref.type])}</span>
          ${ref.pdf ? `<a href="${escape(ref.pdf)}">${ref.arxiv && ref.venue ? 'arXiv PDF' : 'PDF'}</a>` : `<a href="${escape(ref.url)}">${t('Source','原文')}</a>`}
          <a class="ref-return" href="#cite-${n}-1" aria-label="${t('Back to text','返回正文')} [${n}]">${t('Back to text','返回正文')} ${icon('arrow','up')}</a>
        </div>
        <details class="ref-code">
          <summary aria-label="BibTeX ${n}">BibTeX</summary>
          <pre tabindex="0"${key === 'yin2026balanced' ? ' id="bibtex"' : ''}>${escape(bib)}</pre>
          <button class="action copy-ref"${key === 'yin2026balanced' ? ' id="copy"' : ''} hidden>${icon('copy')} <span aria-live="polite">${t('Copy BibTeX','复制 BibTeX')}</span></button>
        </details>
      </div>
    </li>`).join('')}</ol>
  </section>`
  return {title, heading, body:annotated, section, file, bibtex:works.map(w=>w.bib).join('\n\n')+'\n'}
}
