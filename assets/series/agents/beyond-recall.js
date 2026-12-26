import {el, t} from './_lab.js'
import {onLanguageSwitch} from '../../language.js'

const format = el('format'), dates = el('dates')
const buttons = document.querySelectorAll('[data-guess]')
let choice = ''
function update() {
  const photo = format.value === 'picture'
  document.querySelectorAll('[data-day]').forEach(label => {
    label.textContent = dates.checked ? '12/' + label.dataset.day : '—'

    label.parentElement.querySelector('svg').style.display = photo ? 'block' : 'none'
    label.parentElement.querySelector('small').hidden = photo
  })
  for (const b of buttons) b.setAttribute('aria-pressed', String(choice === b.dataset.guess))
  const correct = photo && dates.checked ? 'orange' : 'unknown'
  const reason = !photo ? t('No color survives in the captions.', '图注没有保留颜色。') :
    !dates.checked ? t('Any photo could be the newest.', '任意一张都可能是最近的照片。') :
      t('December 22 is the latest. Its key is on orange.', '12 月 22 日最晚，钥匙在橙盘。')
  el('ag-result').textContent = choice ? (correct === choice ? t('Supported. ', '证据支持。') : t('Look again. ', '再看看。')) + reason :
    t('Choose the tray or say what is missing.', '请选择托盘或指出证据不足。')
}
for (const b of buttons) b.onclick = () => { choice = b.dataset.guess; update() }
format.oninput = dates.oninput = () => { choice = ''; update() }
onLanguageSwitch('agents-album', () => [format.value, dates.checked, choice], saved => {
  format.value = saved[0]
  dates.checked = saved[1]
  choice = saved[2]
})
update()
