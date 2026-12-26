import {bind, el, t, display} from './lab.js'

bind(() => {
  const size = el('long-job').valueAsNumber
  const tasks = ['10101010','11110000','00001111'][el('queue').value]
  display('long-job',size)
  const schedules = []
  const times = []
  for (const sync of [true,false]) {
    const free = [0,0,0,0], rows = [[],[],[],[]]
    for (let i=0; i<8; i++) {
      const k = sync ? i%4 : free.indexOf(Math.min(...free))
      if (sync && i===4) free.fill(Math.max(...free))
      const isLong = tasks[i]==='1'
      const duration = isLong ? size : 1
      rows[k].push({start:free[k], duration, isLong})
      free[k] += duration
    }
    const end = Math.max(...free)
    times.push(end)
    schedules.push(rows)
  }
  const horizon = Math.max(...times)
  document.querySelector('.adapter-rows').innerHTML = schedules.map((rows,i)=>{
    const lane = jobs => jobs.map(({start,duration,isLong}) =>
      `<b style="left:${100*start/times[i]}%;width:${100*duration/times[i]}%;background:${isLong?'#b1440e':'#164bc3'}"></b>`).join('')
    const title = i ? t('First available','空闲即接单') : t('Two waves','分两轮')
    return `<p>${title} · ${times[i]}</p>` + rows.map(jobs =>
      `<div style="width:${100*times[i]/horizon}%">${lane(jobs)}</div>`).join('')
  }).join('')
  const saved = times[0]-times[1]
  el('finished').textContent = saved ? t(`The open queue saves ${saved} time units.`,`空闲即接单节省 ${saved} 个时间单位。`) : t('Both finish together.','两种排法同时完成。')
})
