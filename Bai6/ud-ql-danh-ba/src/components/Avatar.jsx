import { useState } from 'react'

function getInitials(name) {
  if (!name || !name.trim()) return '?'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Avatar({ src, name, size = 'md' }) {
  const [hasError, setHasError] = useState(false)
  const [prevSrc, setPrevSrc] = useState(src)

  if (src !== prevSrc) {
    setPrevSrc(src)
    setHasError(false)
  }

  const sizeClass = size === 'lg' ? 'avatar avatar-lg' : 'avatar avatar-md'

  if (!src || hasError) {
    return (
      <div className={`${sizeClass} avatar-fallback`} aria-label={name || 'Avatar'}>
        {getInitials(name)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name || 'Contact avatar'}
      className={sizeClass}
      onError={() => setHasError(true)}
    />
  )
}
