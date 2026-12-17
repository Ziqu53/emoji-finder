import { useState } from 'react'
import { emojis } from './emojis'
import EmojiCard from './EmojiCard'

// The design repeats the number key on the starting screen only.
const [hundred, numbers] = emojis
const featured = [hundred, numbers, numbers]

function findEmojis(query: string) {
  const search = query.trim().toLowerCase()
  if (!search) return featured

  const terms = search.split(/\s+/)
  return emojis.filter(({ symbol, title, keywords, aliases }) => {
    const text = [symbol, title, keywords, aliases].join(' ').toLowerCase()
    return terms.every((term) => text.includes(term))
  })
}

export default function App() {
  const [query, setQuery] = useState('')
  const results = findEmojis(query)

  return (
    <>
      <header className="hero">
        <h1>Emoji Finder</h1>
        <p>Find emoji by keywords</p>
      </header>

      <main>
        <search>
          <input
            type="search"
            aria-label="Find emoji by keywords"
            placeholder="Placeholder"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </search>

        {results.length > 0 ? (
          <ul className="cards" aria-label="Emoji results">
            {results.map((emoji, index) => (
              <li key={`${emoji.symbol}-${index}`}>
                <EmojiCard emoji={emoji} />
              </li>
            ))}
          </ul>
        ) : (
          <output className="empty">No emoji found. Try another keyword.</output>
        )}
      </main>
    </>
  )
}
