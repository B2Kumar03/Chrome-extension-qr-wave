export const POPUP_WIDTH = 360

/** Chrome extension popup max height. */
export const CHROME_POPUP_MAX_HEIGHT = 600

const MIN_POPUP_HEIGHT = 400

function isExtensionContext() {
  return typeof chrome !== 'undefined' && Boolean(chrome.runtime?.id)
}

function getMaxPopupHeight() {
  if (isExtensionContext()) return CHROME_POPUP_MAX_HEIGHT
  return Math.min(CHROME_POPUP_MAX_HEIGHT, window.innerHeight)
}

export function setPopupViewportHeight() {
  document.documentElement.style.setProperty(
    '--popup-height',
    `${getMaxPopupHeight()}px`
  )
}

/** Fit UI inside popup — no scrollbars (scale down only when needed). */
export function fitPopupContent() {
  const viewport = document.getElementById('popup-viewport')
  const root = document.getElementById('root')
  if (!viewport || !root) return

  const maxH = getMaxPopupHeight()

  root.style.transform = ''
  root.style.width = ''
  viewport.style.height = ''

  const contentH = root.scrollHeight

  if (contentH <= maxH) {
    document.documentElement.style.setProperty('--popup-height', `${contentH}px`)
    return
  }

  const scale = maxH / contentH
  document.documentElement.style.setProperty('--popup-height', `${maxH}px`)
  viewport.style.height = `${maxH}px`
  root.style.width = `${POPUP_WIDTH}px`
  root.style.transformOrigin = 'top left'
  root.style.transform = `scale(${scale})`
}

let layoutTimer
export function updatePopupLayout() {
  clearTimeout(layoutTimer)
  layoutTimer = setTimeout(() => {
    setPopupViewportHeight()
    requestAnimationFrame(fitPopupContent)
  }, 0)
}
