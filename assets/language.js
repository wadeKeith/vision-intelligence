// Hand off the current exercise once, in this tab, when the reader changes language.
export function onLanguageSwitch(name, capture, restore) {
  const link = document.querySelector('.language')
  const key = 'vi-lab:' + name
  link.addEventListener('click', () => {
    try {
      sessionStorage.setItem(key, JSON.stringify(capture()))
    } catch {
      // The language link still works if the browser disables storage.
    }
  })
  let saved
  try {
    saved = sessionStorage.getItem(key)
    sessionStorage.removeItem(key)
  } catch { return }
  if (saved) restore(JSON.parse(saved))
}
