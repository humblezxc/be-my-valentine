import { useState, useCallback, useRef } from 'react'
import { motion } from 'motion/react'
import { config } from '../../config'
import styles from './QuestionPage.module.css'

interface Props {
  onYes: () => void
}

const NO_STAGES = [
  { text: 'No', scale: 1 },
  { text: 'Are you sure?', scale: 0.85 },
  { text: 'Really?!', scale: 0.7 },
  { text: 'Please reconsider...', scale: 0.55 },
  { text: '', scale: 0 }, // disappears
]

function QuestionPage({ onYes }: Props) {
  const [noStage, setNoStage] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null)

  const runAway = useCallback(() => {
    if (noStage >= NO_STAGES.length - 1) return

    setNoStage((s) => s + 1)

    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const padding = 60
    const x = padding + Math.random() * (rect.width - padding * 2)
    const y = padding + Math.random() * (rect.height - padding * 2)
    setNoPos({ x, y })
  }, [noStage])

  const stage = NO_STAGES[noStage]
  const isGone = noStage >= NO_STAGES.length - 1

  return (
    <motion.div
      ref={containerRef}
      className={styles.page}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className={styles.question}>
        Will you be my Valentine, {config.name}?
      </h2>

      <div className={styles.buttons}>
        <motion.button
          className={styles.yesButton}
          onClick={onYes}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={isGone ? { scale: [1, 1.15, 1], transition: { repeat: Infinity, duration: 1.5 } } : {}}
        >
          Yes! 💖
        </motion.button>

        {!isGone && (
          <motion.button
            className={styles.noButton}
            onClick={runAway}
            onMouseEnter={runAway}
            onTouchStart={runAway}
            animate={{
              scale: stage.scale,
              ...(noPos ? { left: noPos.x, top: noPos.y } : {}),
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            style={noPos ? { position: 'fixed', zIndex: 50 } : undefined}
          >
            {stage.text}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

export default QuestionPage
