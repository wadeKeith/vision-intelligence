import {bind, el, t, display} from './lab.js'

const files = JSON.parse(el('glimmer-picker').dataset.files)
const helper = el('helper')
bind(() => {
  const [name, base, extra] = files[el('format').value]
  const cap = el('cap').valueAsNumber
  display('cap',cap.toFixed(1)+' GB')
  helper.disabled = name === 'GGUF'
  if (helper.disabled) helper.checked = true
  const added = helper.disabled || helper.checked ? extra : 0
  const total = Math.round((base+added)*10)/10
  const diff = Math.abs(total-cap).toFixed(1)
  const bar = document.querySelector('.glimmer-bar')
  bar.children[0].style.width = base/70*100+'%'
  bar.children[1].style.width = added/70*100+'%'
  bar.children[2].style.left = cap/70*100+'%'
  const field = (label,n)=>`<span>${label}<b>${n.toFixed(1)} GB</b></span>`
  el('files').innerHTML = field(name,base)+field(helper.disabled?t('Bundled','随包附带'):t('Drafter','草稿模型'),added)+field(t('Total','合计'),total)
  el('fits').textContent = total > cap ? t(`${diff} GB over the limit.`,`超出额度 ${diff} GB。`) :
    t(`Fits on paper with ${diff} GB left.`,`按列出的大小估算，还剩 ${diff} GB。`)
})
