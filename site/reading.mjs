// Count published prose and captions, without counting widget data or SVG labels.
export function readingMinutes(lead, body) {
  const blocks = [...body.matchAll(/<(p|h[2-4]|figcaption|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/g)]
  const text = [lead, ...blocks.map(match => match[2])].join(' ').replace(/<[^>]+>|&#?\w+;|\[@[\w.-]+\]/g, ' ')
  const han = text.match(/\p{Script=Han}/gu)?.length || 0
  const words = text.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+(?:['’‑.-][\p{L}\p{N}]+)*/gu)?.length || 0
  const figures = body.match(/<figure\b/g)?.length || 0
  // Allow 15 seconds to inspect each figure. Time spent experimenting is up to the reader.
  return Math.max(1, Math.ceil(words / 200 + han / 350 + figures / 4))
}

export function readingLabel(t, icon, minutes) {
  const hint = t('Estimated reading time, excluding videos and hands-on experiments', '预计阅读时长，不含看视频和动手实验的时间')
  return `<time class="read-time" datetime="PT${minutes}M" title="${hint}">${icon('clock')}${t(`${minutes} min read`, `约 ${minutes} 分钟读完`)}</time>`
}
