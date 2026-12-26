import {el, num, readout, start, t} from './_lab.js'

start('credit', () => {
  const a = num('advantage')
  const error = a * 1.5 * num('severity') * (1 + .2 * num('fork'))
  const repair = a * 1.3 * .8 * 1.1
  readout('severity', num('severity').toFixed(2))
  readout('fork', num('fork').toFixed(1))
  document.querySelectorAll('.ag-signs > div').forEach((row, i) => {
    const val = [a, error, repair][i]
    row.querySelector('b').textContent = (val > 0 ? '+' : '') + val.toFixed(3)
    const bar = row.querySelector('i')
    bar.style.width = 100 * Math.abs(val) / 3.6 + '%'
    bar.style.left = (val < 0 ? 50 + 100 * val / 3.6 : 50) + '%'
    bar.className = val < 0 ? 'ag-sun' : 'ag-blue'
  })
  el('ag-result').textContent = a === 0 ? t('No shared signal. Every bar stays at zero.', '共享优势为零，所有步骤都得到零。') :
    error === 0 ? t('The error carries zero weight.', '错误步骤的权重为零。') :
    a < 0 ? t('Even the correction receives a negative signal.', '补救步骤也收到负向信号。') :
    error > repair ? t('The error earns more positive credit than the repair.', '错误得到的正向信号比补救还大。') :
    t('The error still receives positive credit.', '错误步骤仍得到正向信号。')
})
