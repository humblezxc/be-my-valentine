import { useCallback } from 'react'
import confetti from 'canvas-confetti'

type ConfettiMode = 'burst' | 'hearts' | 'subtle'

export function useConfetti() {
  return useCallback((mode: ConfettiMode) => {
    switch (mode) {
      case 'burst':
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#ff6b9d', '#e91e6b', '#ff9eb5', '#fff0f5', '#e74c6f'],
        })
        break

      case 'hearts': {
        const heart = confetti.shapeFromText({ text: '💖', scalar: 2 })
        confetti({
          shapes: [heart],
          scalar: 2,
          particleCount: 30,
          spread: 60,
          origin: { y: 0.5 },
          gravity: 0.6,
          ticks: 200,
        })
        break
      }

      case 'subtle':
        confetti({
          particleCount: 20,
          spread: 50,
          origin: { x: Math.random(), y: 0 },
          colors: ['#ff6b9d', '#e91e6b', '#ff9eb5'],
          gravity: 1.2,
          ticks: 150,
        })
        break
    }
  }, [])
}
