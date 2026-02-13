import { useMemo } from 'react'
import styles from './FloatingHeartsBackground.module.css'

const HEARTS = ['💕', '💗', '💖', '💘', '❤️', '💝', '💓']

interface Heart {
  id: number
  emoji: string
  left: number
  size: number
  delay: number
  duration: number
  opacity: number
}

function FloatingHeartsBackground() {
  const hearts = useMemo<Heart[]>(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: HEARTS[i % HEARTS.length],
      left: Math.random() * 100,
      size: 14 + Math.random() * 22,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      opacity: 0.15 + Math.random() * 0.35,
    }))
  }, [])

  return (
    <div className={styles.container} aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className={styles.heart}
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            opacity: h.opacity,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}

export default FloatingHeartsBackground
