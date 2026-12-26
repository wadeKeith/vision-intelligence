import {article} from '../../layout.mjs'

export function field(t, slug, kind, title, description, demo) {
  return {
    path: `blog/${slug}/`, group: 'robotics', date: '2026-12-27', authors: 'VI-Lab',
    kind: t(...kind), title: t(...title), description: t(...description),
    demo: {id: 'try', label: t(...demo)}, image: slug, cover: slug, alt: '',
    script: 'series/robotics/' + slug, style: 'series/robotics/field'
  }
}

export function story(ctx, post, next, sections) {
  const labels = {}
  const body = sections.map(([id, heading, ...items]) => {
    const title = ctx.t(...heading)
    labels[id] = id === 'insight' ? ctx.t('Our reading', '我们的判断')
      : id === 'takeaway' ? ctx.t('Takeaway', '带走什么') : title
    return `<section id="${id}"${id === 'takeaway' ? ' class="viewpoint"' : ''}>
        <h2>${title}</h2>
        ${items.map(item => typeof item === 'string' ? item : `<p>${ctx.t(...item)}</p>`).join('\n        ')}
      </section>`
  }).join('\n      ')
  return article(ctx, post, labels, body, next)
}

export function lab(title, controls, note) {
  return `<figure id="try" class="experiment field-lab">
    <h3>${title}</h3>
    ${controls}
    <div class="field-answer" role="status"></div>
    <figcaption>${note}</figcaption>
  </figure>`
}

export function range(id, label, min, max, value, unit = '', step = 1) {
  return `<label class="field-range">${label}
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}">
    <span aria-hidden="true">${value}${unit}</span></label>`
}

// All values share a zero baseline. Numbers stay visible without CSS or JS.
export function bars(title, rows, note, max = 100, unit = '%') {
  return `<figure class="evidence">
    <h3>${title}</h3>
    ${rows.map(([label, value, secondary]) => `<div class="bar-record">
      <span>${label}</span><i aria-hidden="true"><i style="width:${Number(value) / max * 100}%"${secondary ? ' class="secondary"' : ''}></i></i>
      <b>${value}${unit}</b></div>`).join('')}
    <figcaption>${note}</figcaption>
  </figure>`
}
