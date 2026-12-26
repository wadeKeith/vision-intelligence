export function choice(id, label, options, selected = 0) {
  return `<div id="${id}" role="group" class="choices v-select" aria-label="${label}">
    ${options.map((text,i)=>`<button aria-pressed="${i===selected}">${text}</button>`).join('')}
  </div>`
}

export function slider(id, label, min, max, value, step=1) {
  return `<div class="v-range">
    <label for="${id}">${label}</label><output for="${id}">${value}</output>
    <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}">
  </div>`
}

// Each series has its own labeled row. Numeric values also remain visible without CSS.
export function bars(rows, max, suffix='') {
  return `<div class="v-bars">${rows.map(([label, value])=>`
    <div><span>${label}</span><b>${value}${suffix}</b>
      <i aria-hidden="true"><i style="width:${100*value/max}%"></i></i>
    </div>`).join('')}
  </div>`
}

export function paired(rows, labels, max) {
  return `<div class="v-compare">
    <div class="v-key">${labels.map(label=>`<span>${label}</span>`).join('')}</div>
    ${rows.map(([label, first, second])=>`<div><strong>${label}</strong>${[first,second].map((n,i)=>`
      <div class="v-twin"><i aria-hidden="true"><i style="width:${100*n/max}%"></i></i>
        <span><span class="v-sr">${labels[i]} </span>${n}</span>
      </div>`).join('')}</div>`).join('')}
  </div>`
}
