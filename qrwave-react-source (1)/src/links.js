export const SIGN_IN_URL = 'https://qrwave.co.in/sign-in'
export const EDIT_URL = 'https://qrwave.co.in/edit'

export function openExternalPage(url) {
  if (typeof chrome !== 'undefined' && chrome.tabs?.create) {
    chrome.tabs.create({ url })
  } else {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}
