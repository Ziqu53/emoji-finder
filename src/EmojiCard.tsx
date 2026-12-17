import { useEffect, useState } from 'react'
import type { Emoji } from './emojis'

export default function EmojiCard({ emoji }: { emoji: Emoji }) {
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => setMessage(''), 1800)
    return () => window.clearTimeout(timeout)
  }, [message])

  async function copyEmoji() {
    try {
      await navigator.clipboard.writeText(emoji.symbol)
      setMessage('Copied!')
    } catch {
      setMessage('Could not copy')
    }
  }

  return (
    <button
      type="button"
      className="card"
      aria-label={`Copy ${emoji.title} ${emoji.symbol}`}
      title="Copy emoji"
      onClick={copyEmoji}
    >
      <span className="card__emoji">{emoji.symbol}</span>
      <span className="card__title" aria-live="polite">{message || emoji.title}</span>
      <span className="card__keywords">{emoji.keywords}</span>
    </button>
  )
}
