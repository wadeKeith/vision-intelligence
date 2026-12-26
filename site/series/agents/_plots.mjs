export function bars(rows, max = 100, suffix = '%') {
  return `<div class="ag-bars">${rows.map(([label, n, color = 'blue']) => `
    <div><span>${label}</span><b>${n}${suffix}</b>
      <div class="ag-track" aria-hidden="true"><i class="ag-${color}" style="width:${100 * n / max}%"></i></div>
    </div>`).join('')}</div>`
}

export function range(id, label, min, max, value, step = 1) {
  return `<div class="ag-control">
    <label for="${id}">${label}</label><output id="${id}-out" for="${id}">${value}</output>
    <input type="range" id="${id}" min="${min}" max="${max}" value="${value}" step="${step}">
  </div>`
}

export function select(id, label, options) {
  return `<label class="ag-select">${label}
    <select id="${id}">${options.map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}</select>
  </label>`
}

export const tiles = (n = 100) => `<div class="ag-tiles" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`
export const result = '<p class="ag-result" id="ag-result" aria-live="polite"></p>'

export function cell(value, max = 100, label = value + '%') {
  return `<td class="ag-meter">${label}<span aria-hidden="true"><i style="width:${100 * value / max}%"></i></span></td>`
}
