import {answer, start, t} from './field.js'

start(() => {
  const jobs = [...document.querySelectorAll('.wam-jobs input:checked')]
  const total = jobs.length * 25
  if (!total) return answer(t('Pick at least one job to compare the policies.', '至少选一项任务，才能比较策略。'))
  const sum = key => jobs.reduce((s, input) => s + Number(input.dataset[key]), 0)
  const w = sum('w'), q = sum('q')
  const winner = w > q ? 'W-WAM' : 'Q-VLA'
  const gap = Math.abs(w-q)
  answer(`W-WAM ${w}/${total} · Q-VLA ${q}/${total}${t('. ', '。')}` +
    (gap ? t(`${winner} leads by ${gap} (${(gap*100/total).toFixed(1)} percentage points).`, `${winner} 多完成 ${gap} 次，领先 ${(gap*100/total).toFixed(1)} 个百分点。`) : t('A tie.', '平局。')))
})
