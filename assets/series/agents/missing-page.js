import {el, start, t} from './_lab.js'

start('page-check', () => {
  const text = el('body-text').checked
  const rows = el('row-links').checked
  const link = el('target-url').checked
  const lines = []
  if (text) lines.push(rows ?
    t('Printmaking · 14:00 · B\nCeramics · 10:00 · A', '版画 · 14:00 · B\n陶艺 · 10:00 · A') :
    t('Printmaking / Ceramics\n10:00 / 14:00\nA / B', '版画 / 陶艺\n10:00 / 14:00\nA / B'))
  if (link) lines.push('https://hall.example/register')
  el('payload').textContent = lines.join('\n') || t('No content delivered','没有交付任何内容')
  el('ag-result').textContent = !text ? t('Missing the program text.', '缺少日程正文。') :
    !rows ? t('Two times × two rooms leave four possible assignments for printmaking.', '两个时间与两间教室，版画课仍有四种可能安排。') :
    !link ? t('The rows are correct. The registration address is missing.', '日程配对正确，还缺报名地址。') :
    t('Ready. Printmaking starts at 14:00 in Studio B, with a link to register.', '交付合格。版画课在 B 教室，14:00 开始，报名地址齐全。')
})
