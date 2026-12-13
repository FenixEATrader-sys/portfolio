import type { CSSProperties, ReactNode } from 'react'
import type { LineColor } from '../data'

interface CardProps {
  title: string
  color: LineColor
  tags: string[]
  children: ReactNode
}

function Card({ title, color, tags, children }: CardProps) {
  return (
    <article
      className="card"
      style={{ '--c': `var(--${color})` } as CSSProperties}
    >
      <h3>{title}</h3>
      {children}
      <div className="tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  )
}

export default Card
