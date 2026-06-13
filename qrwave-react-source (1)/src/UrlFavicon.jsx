import { useEffect, useState } from 'react'
import { faviconFromUrl } from './favicon.js'

export default function UrlFavicon({ url, tabFavicon }) {
  const [failed, setFailed] = useState(false)
  const src = tabFavicon || faviconFromUrl(url)

  useEffect(() => {
    setFailed(false)
  }, [url, tabFavicon])

  if (!src || failed) {
    return <div className="url-dot" aria-hidden="true" />
  }

  return (
    <img
      className="url-favicon"
      src={src}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}
