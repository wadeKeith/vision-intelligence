import {el, num, readout, start, t} from './_lab.js'

function cohort(starts) {
  let waiting = 0, done = 0
  for (let month = 1; month <= num('window'); month++) {
    const ready = month - num('delay')
    if (ready >= 1 && ready <= 6) waiting += starts
    const released = Math.min(waiting, num('slots'))
    done += released
    waiting -= released
  }
  const counts = [done, waiting, 6 * starts - done - waiting]
  const output = el('done-' + starts)
  output.textContent = t(`${done} finished`, `完成 ${done} 项`)
  output.parentElement.querySelectorAll('i').forEach((bar, i) => {
    bar.style.width = 100 * counts[i] / 342 + '%'
  })
  return {waiting, done}
}

start('queue', () => {
  for (const id of ['delay','slots','window']) readout(id, num(id))
  const a = cohort(50), b = cohort(57)
  el('ag-result').textContent = t(
    `The larger cohort has ${b.done-a.done} extra outputs. The groups have ${a.waiting} and ${b.waiting} waiting for review.`,
    `大组多完成 ${b.done-a.done} 项。两组各有 ${a.waiting} 项和 ${b.waiting} 项在等待审核。`)
})
