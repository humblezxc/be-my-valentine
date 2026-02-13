import { useEffect } from 'react'
import { motion } from 'motion/react'
import { config } from '../../config'
import { useConfetti } from '../../hooks/useConfetti'
import styles from './CelebrationPage.module.css'

function CelebrationPage() {
  const fireConfetti = useConfetti()

  useEffect(() => {
    // Initial burst
    fireConfetti('burst')
    const t1 = setTimeout(() => fireConfetti('hearts'), 800)
    const t2 = setTimeout(() => fireConfetti('burst'), 1600)

    // Repeating subtle confetti
    const interval = setInterval(() => {
      fireConfetti('subtle')
    }, 4000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearInterval(interval)
    }
  }, [fireConfetti])

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      <motion.div
        className={styles.emoji}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        🥳💕
      </motion.div>

      <h1 className={styles.title}>Yaaay!</h1>
      <p className={styles.message}>{config.celebrationMessage}</p>

      <motion.div
        className={styles.hearts}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        💖💗💝💕💘
      </motion.div>
    </motion.div>
  )
}

export default CelebrationPage
