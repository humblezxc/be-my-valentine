import { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { config } from '../../config'
import styles from './LandingPage.module.css'

interface Props {
  onStart: () => void
}

function LandingPage({ onStart }: Props) {
  const greeting = `Hey, ${config.name}!`
  const [displayed, setDisplayed] = useState('')
  const [showButton, setShowButton] = useState(false)
  const indexRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current++
      setDisplayed(greeting.slice(0, indexRef.current))
      if (indexRef.current >= greeting.length) {
        clearInterval(interval)
        setTimeout(() => setShowButton(true), 400)
      }
    }, 80)
    return () => clearInterval(interval)
  }, [greeting])

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className={styles.greeting}>
        {displayed}
        <span className={styles.cursor}>|</span>
      </h1>
      <p className={styles.subtitle}>{config.greetingMessage}</p>
      {showButton && (
        <motion.button
          className={styles.button}
          onClick={onStart}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          Open Your Valentine 💌
        </motion.button>
      )}
    </motion.div>
  )
}

export default LandingPage
