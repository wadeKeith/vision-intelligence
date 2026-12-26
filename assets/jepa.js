const el = id => document.getElementById(id)
const t = (en, cn) => document.documentElement.lang === 'zh-CN' ? cn : en

const reveal = el('reveal-cover')
reveal.hidden = false
reveal.onclick = () => {
  const visible = reveal.parentElement.classList.toggle('unmasked')
  reveal.setAttribute('aria-pressed', String(visible))
  reveal.textContent = visible ? t('Hide patches', '遮住图块') : t('Reveal image', '显示原图')
}

const scenes = ['kingfisher', 'tram', 'sail']
const widths = [6, 10, 14]
const scene = el('scene'), size = el('size'), rim = el('rim')
const picks = [...document.querySelectorAll('.picks button')]
const data = await fetch(new URL('./experiment/jepa.json', import.meta.url)).then(r => r.json())
const photos = {}
await Promise.all(scenes.map(async key => {
  const img = new Image()
  img.src = new URL(`./${key}.webp`, import.meta.url)
  await img.decode()
  photos[key] = img
}))

// A candidate is shown at screen resolution. The scores come from 256 × 256 inputs.
function tile(sceneIndex, variant) {
  const canvas = document.createElement('canvas')
  const width = Number(size.value) * 64
  canvas.width = canvas.height = width
  const c = canvas.getContext('2d')
  const photo = photos[scenes[sceneIndex]]
  function center(img, inset) {
    const side = (width - 2 * inset) * Math.min(img.width, img.height) / 1024
    c.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side,
      inset, inset, width - 2 * inset, width - 2 * inset)
  }
  center(photo, 0)
  const inset = variant > 2 ? 64 : 0
  if (variant === 1 || variant === 3) {
    c.translate(width, 0)
    c.scale(-1, 1)
    center(photo, inset)
  } else if (variant) {
    center(photos[scenes[(sceneIndex + 1) % scenes.length]], inset)
  }
  return canvas
}

function heatmap(canvas, cells) {
  const c = canvas.getContext('2d')
  const n = Math.sqrt(cells.length)
  const cell = canvas.width / n
  c.fillStyle = '#f3f8ff'
  c.fillRect(0, 0, canvas.width, canvas.height)
  cells.forEach((v, i) => {
    c.fillStyle = `rgb(0 55 188 / ${v / 1000})`
    c.fillRect(i % n * cell, Math.floor(i / n) * cell, cell - 1, cell - 1)
  })
}
heatmap(el('example-map'), data.sail[10].cells[0])

const hole = document.querySelector('.hole')
const map = el('cell-map')
const legend = document.querySelector('.map-scale')
const tools = document.querySelector('.map-tools')
const letters = ['A', 'B', 'C']
const title = document.querySelector('.game-right h3')
const result = el('judgement')
const orders = [[2,0,1],[1,2,0],[0,2,1],[0,1,2],[1,0,2],[2,1,0],[1,2,0],[0,1,2],[2,0,1]]
let selected, variants, experiment, best, answer
const firstPicks = new Map()
function tally() {
  const scores = [...firstPicks.values()]
  document.querySelector('.tally').hidden = scores.length === 0
  el('played').textContent = scores.length + ' / 9'
  el('human').textContent = scores.filter(s => s.human).length
  el('model').textContent = scores.filter(s => s.model).length
}
el('reset-game').onclick = () => {
  firstPicks.clear()
  tally()
  scene.value = 'tram'
  size.value = '10'
  rim.checked = false
  round()
  scene.focus()
}

function setMap(show) {
  map.hidden = !show
  legend.hidden = !show
  el('show-map').setAttribute('aria-pressed', String(show))
  el('show-map').textContent = show ? t('Show tile','显示图块') : t('Show similarity map','显示相似度图')
}
el('show-map').onclick = () => setMap(map.hidden)

function choose(i) {
  const solution = variants.indexOf(0)
  const highest = variants.indexOf(best)
  if (answer == null) {
    const key = scene.value + size.value
    if (!firstPicks.has(key)) {
      firstPicks.set(key, {answer:i, human:i === solution, model:best === 0})
      tally()
    }
    answer = firstPicks.get(key).answer
  }
  selected = i
  const chosen = variants[i]
  const image = tile(scenes.indexOf(scene.value), chosen)
  hole.replaceChildren(image)
  hole.classList.add('filled')
  for (const [index, button] of picks.entries()) {
    button.setAttribute('aria-pressed', String(i === index))
    button.querySelector('small').textContent = experiment.cosine[variants[index]].toFixed(4)
    button.classList.toggle('original', index === solution)
  }
  const verdict = answer === -1 ? t(`The original is ${letters[solution]}.`, `原图为 ${letters[solution]}。`) : answer === solution ? t('You got it!', '答对了！') :
    t(`You chose ${letters[answer]}. The original is ${letters[solution]}.`, `你选了 ${letters[answer]}，原图是 ${letters[solution]}。`)
  const detail = [t('Original', '原图'), t('Mirrored','镜像'), t('Other scene', '其他场景')][chosen === 0 ? 0 : (chosen % 2 ? 1 : 2)]
  title.textContent = t('Model similarity', '模型相似度')
  result.innerHTML = `<strong>${verdict}</strong><p>${t(`V-JEPA 2 ranks ${letters[highest]} first.`, `V-JEPA 2 将 ${letters[highest]} 排在第一。`)}</p>
    <small>${t('Viewing', '当前查看')} ${letters[i]} · ${detail}</small>`
  tools.hidden = false
  heatmap(map, experiment.cells[chosen])
}

function round() {
  const s = scenes.indexOf(scene.value)
  const index = 3 * s + widths.indexOf(Number(size.value))
  experiment = data[scene.value][size.value]
  const candidates = rim.checked ? [0, 3, 4] : [0, 1, 2]
  variants = orders[index].map(i => candidates[i])
  best = variants.reduce((a, b) => experiment.cosine[a] > experiment.cosine[b] ? a : b)
  const full = el('full-scene')
  full.src = photos[scene.value].src
  full.alt = scene.selectedOptions[0].text + t(' with its center hidden','，中央区域已遮挡')
  full.parentElement.style.setProperty('--hole', (Number(size.value) / 16 * 100) + '%')
  selected = answer = undefined
  hole.innerHTML = '<b>?</b>'
  hole.classList.remove('filled')
  tools.hidden = true
  setMap(false)
  title.textContent = t('Which tile fits?', '哪一块是原图？')
  result.textContent = t('Pick a tile to reveal the scores.', '选择一块拼图，揭晓模型分数。')
  for (const [i, button] of picks.entries()) {
    button.querySelector('.candidate-img').replaceChildren(tile(s, variants[i]))
    button.querySelector('small').textContent = ''
    button.classList.remove('original')
    button.setAttribute('aria-pressed','false')
    button.onclick = () => choose(i)
  }
}
scene.onchange = size.onchange = round
rim.onchange = () => {
  const previous = selected, previousAnswer = answer
  round()
  answer = previousAnswer
  if (previous != null) choose(previous)
}
el('next').onclick = () => {
  const s = scenes.indexOf(scene.value)
  scene.value = scenes[(s + 1) % 3]
  if (s === 2) size.value = widths[(widths.indexOf(Number(size.value)) + 1) % 3]
  round()
  if (el('puzzle').getBoundingClientRect().top < 0) el('puzzle').scrollIntoView({block:'start'})
}
round()

const labels = {
  kingfisher: t('Kingfisher', '翠鸟'),
  tram: t('Tram','电车'),
  sail: t('Sailboat','帆船')
}
function scoreboard(mode) {
  const matched = mode !== 'raw'
  const candidates = matched ? [0, 3, 4] : [0, 1, 2]
  const metric = mode === 'inside' ? 'inner_seam' : 'seam'
  el('scoreboard').dataset.mode = mode
  for (const [key, prefix] of [['cosine','network'], [metric,'edge']]) {
    let correct = 0, ties = 0
    const grid = el(prefix + '-grid')
    grid.replaceChildren()
    for (const name of scenes) {
      for (const w of widths) {
        const values = candidates.map(id => data[name][w][key][id])
        const tie = values.every(v => v === values[0])
        const hit = !tie && values[0] === (key === 'cosine' ? Math.max(...values) : Math.min(...values))
        correct += Number(hit)
        ties += Number(tie)
        const cell = document.createElement('button')
        cell.textContent = tie ? '–' : hit ? '✓' : '×'
        cell.className = tie ? 'tie' : hit ? 'hit' : 'miss'
        cell.title = `${labels[name]} ${w} × ${w}, ${tie ? t('tie','并列') : hit ? t('original','原图领先') : t('another tile','其他图块领先')}`
        cell.setAttribute('aria-label', cell.title)
        cell.onclick = () => {
          scene.value = name
          size.value = w
          rim.checked = matched
          round()
          answer = -1
          choose(variants.indexOf(best))
          el('puzzle').scrollIntoView({block:'start'})
          scene.focus({preventScroll:true})
        }
        grid.append(cell)
      }
    }
    el(prefix + '-n').textContent = ties === 9 ? t('9 ties','9 次并列') : correct + ' / 9'
  }
  const notes = {
    raw: t('Both pick the original every time. The white line shows the boundary checked by the color rule.', '两种方法每次都选中原图。白线标出了色差规则检查的边界。'),
    rim: t('The original rim hides the cut from the rule. V-JEPA 2 now favors a different tile in two puzzles.', '共用外沿后，外圈色差完全一样。V-JEPA 2 有两次更喜欢其他图块。'),
    inside: t('Same tiles, same model scores. Move the white line 16 pixels inward and the color rule wins every round again.', '图块和模型的分数都没变。把检测线向内移 16 像素，色差规则又能全部答对。')
  }
  el('test-note').textContent = notes[mode]
}
const tests = document.querySelectorAll('[data-test]')
for (const button of tests) button.onclick = () => {
  for (const peer of tests) peer.setAttribute('aria-pressed', String(peer === button))
  scoreboard(button.dataset.test)
}
scoreboard('raw')
