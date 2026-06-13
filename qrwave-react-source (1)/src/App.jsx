import { useState, useEffect, useRef, useCallback } from 'react'
import QRCode from 'qrcode'
import { APP_ICON_URL } from './appIcon.js'
import { updatePopupLayout } from './popupViewport.js'
import { faviconFromUrl } from './favicon.js'
import UrlFavicon from './UrlFavicon.jsx'

const AppLogo = ({ className = '' }) => (
  <img src={APP_ICON_URL} alt="" className={className} draggable={false} />
)

const IconDownload = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)
const IconCopy = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/>
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
  </svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" stroke="#10B981" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const IconScan = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9V5a2 2 0 012-2h4"/><path d="M21 9V5a2 2 0 00-2-2h-4"/>
    <path d="M3 15v4a2 2 0 002 2h4"/><path d="M21 15v4a2 2 0 01-2 2h-4"/>
    <line x1="7" y1="12" x2="17" y2="12"/>
  </svg>
)

const SIZES = [
  { label: 'S', px: 120 },
  { label: 'M', px: 152 },
  { label: 'L', px: 188 },
  { label: 'XL', px: 228 },
]

export default function App() {
  const [url, setUrl]               = useState('')
  const [tabFavicon, setTabFavicon] = useState(null)
  const [fgColor, setFgColor]       = useState('#000000')
  const [bgColor, setBgColor]       = useState('#ffffff')
  const [size, setSize]             = useState(152)
  const [isReady, setIsReady]       = useState(false)
  const [loading, setLoading]       = useState(true)
  const [toast, setToast]           = useState('')
  const [showToast, setShowToast]   = useState(false)
  const [copied, setCopied]         = useState(false)

  const canvasRef  = useRef(null)
  const genTimer   = useRef(null)

  const showToastMsg = (msg) => {
    setToast(msg); setShowToast(true)
    setTimeout(() => setShowToast(false), 2200)
  }

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs?.[0]
        const tabUrl = tab?.url || 'https://example.com'
        setUrl(tabUrl)
        setTabFavicon(tab?.favIconUrl || faviconFromUrl(tabUrl))
      })
    } else {
      const demo = 'https://example.com'
      setUrl(demo)
      setTabFavicon(faviconFromUrl(demo))
    }
  }, [])

  const generateQR = useCallback((targetUrl, fg, bg, sz) => {
    clearTimeout(genTimer.current)
    genTimer.current = setTimeout(async () => {
      if (!targetUrl?.trim()) return
      setLoading(true); setIsReady(false)
      try {
        const dataUrl = await QRCode.toDataURL(targetUrl, {
          width: sz, margin: 2,
          color: { dark: fg, light: bg },
          errorCorrectionLevel: 'H'
        })
        const img = new Image()
        img.onload = () => {
          const canvas = canvasRef.current
          if (!canvas) return
          canvas.width = sz; canvas.height = sz
          const ctx = canvas.getContext('2d')
          ctx.clearRect(0, 0, sz, sz)
          ctx.drawImage(img, 0, 0, sz, sz)
          setLoading(false); setIsReady(true)
          updatePopupLayout()
        }
        img.src = dataUrl
      } catch {
        setLoading(false)
        showToastMsg('Could not generate QR for this URL')
      }
    }, 150)
  }, [])

  useEffect(() => {
    if (url) generateQR(url, fgColor, bgColor, size)
  }, [url, fgColor, bgColor, size, generateQR])

  useEffect(() => {
    updatePopupLayout()
  }, [loading, isReady, url])

  const handleUrlChange = (nextUrl) => {
    setUrl(nextUrl)
    setTabFavicon(faviconFromUrl(nextUrl))
  }

  const handleDownload = () => {
    if (!isReady) return
    const canvas = canvasRef.current
    const link = document.createElement('a')
    try { link.download = 'qrwave-' + new URL(url).hostname + '.png' }
    catch { link.download = 'qrwave.png' }
    link.href = canvas.toDataURL('image/png')
    link.click()
    showToastMsg('✓ QR code saved as PNG')
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true); showToastMsg('✓ URL copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <>
      <header className="header">
        <div className="brand">
          <div className="brand-icon"><AppLogo /></div>
          <span className="brand-name">QR<span>Wave</span></span>
        </div>
        <button type="button" className="btn-signin btn-coming-soon" disabled>
          Coming Soon
        </button>
      </header>

      <div className="body">
        <div>
          <div className="field-label">Page URL</div>
          <div className="url-wrap">
            <UrlFavicon url={url} tabFavicon={tabFavicon} />
            <input
              className="url-input"
              type="text"
              value={url}
              placeholder="Loading current tab…"
              onChange={e => handleUrlChange(e.target.value)}
            />
          </div>
        </div>

        <div className="qr-card">
          <div className={`qr-box${isReady ? ' ready' : ''}`}>
            {loading && (
              <div className="spinner">
                <div className="spin-ring" />
                <span className="spin-text">Generating…</span>
              </div>
            )}
            <canvas
              ref={canvasRef}
              className="qr-canvas"
              style={{ display: loading ? 'none' : 'block' }}
            />
          </div>

          <div className="controls-row">
            <div className="ctrl">
              <div className="field-label">QR Color</div>
              <div className="color-box" onClick={() => document.getElementById('fg-pick').click()}>
                <div className="swatch" style={{ background: fgColor }}>
                  <input type="color" id="fg-pick" value={fgColor}
                    onChange={e => setFgColor(e.target.value)} />
                </div>
                <span className="color-val">{fgColor}</span>
              </div>
            </div>
            <div className="ctrl">
              <div className="field-label">Background</div>
              <div className="color-box" onClick={() => document.getElementById('bg-pick').click()}>
                <div className="swatch" style={{ background: bgColor, border: '1.5px solid #e2e8f0' }}>
                  <input type="color" id="bg-pick" value={bgColor}
                    onChange={e => setBgColor(e.target.value)} />
                </div>
                <span className="color-val">{bgColor}</span>
              </div>
            </div>
          </div>

          <div className="size-group">
            {SIZES.map(s => (
              <button key={s.label} type="button" className={`sz${size === s.px ? ' active' : ''}`}
                onClick={() => setSize(s.px)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="actions-main">
          <button type="button" className="btn-download" onClick={handleDownload}>
            <IconDownload />
            Download PNG
          </button>
          <button type="button" className={`btn-icon${copied ? ' copied' : ''}`} onClick={handleCopy}
            title="Copy URL">
            {copied ? <IconCheck /> : <IconCopy />}
          </button>
        </div>

        <div className="actions-secondary">
          <button type="button" className="btn-secondary btn-insights btn-coming-soon" disabled>
            Coming Soon
          </button>
          <button type="button" className="btn-secondary btn-edit btn-coming-soon" disabled>
            Coming Soon
          </button>
        </div>

        <div className="hint">
          <IconScan />
          Scan with any camera to open this page
        </div>
      </div>

      <div className={`toast${showToast ? ' show' : ''}`}>{toast}</div>
    </>
  )
}
