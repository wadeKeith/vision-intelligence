// The same scale applies to every row in a figure. Labels retain the original units.
export function bars(title, rows, caption, max = Math.max(...rows.map(r => r[1]))) {
  return `<figure class="model-chart">
    <h3>${title}</h3>
    ${rows.map(([name, value, label, accent]) => `<div class="model-row">
      <span>${name}</span><b>${label ?? value}</b>
      <i aria-hidden="true"><em class="${accent ? 'warm' : ''}" style="width:${100 * value / max}%"></em></i>
    </div>`).join('')}
    <figcaption>${caption}</figcaption>
  </figure>`
}

export function range(id, label, min, max, value, step = 1) {
  return `<label class="model-slider" for="${id}">${label}<output for="${id}">${value}</output></label>
    <input type="range" id="${id}" value="${value}" min="${min}" max="${max}" step="${step}">`
}

export function select(id, label, options, selected = 0) {
  return `<label class="model-select">${label}
    <select id="${id}">${options.map((text,i) => `<option value="${i}"${i===selected?' selected':''}>${text}</option>`).join('')}</select>
  </label>`
}
