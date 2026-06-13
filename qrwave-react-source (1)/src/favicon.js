/** Favicon URL for a page (Google favicon service — works in extension popups). */
export function faviconFromUrl(urlString) {
  if (!urlString?.trim()) return null
  try {
    const { hostname } = new URL(urlString)
    if (!hostname || hostname === 'chrome' || urlString.startsWith('chrome://')) {
      return null
    }
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=32`
  } catch {
    return null
  }
}
