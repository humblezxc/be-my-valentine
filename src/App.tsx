import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import FloatingHeartsBackground from './components/FloatingHeartsBackground/FloatingHeartsBackground'
import MusicController from './components/MusicController/MusicController'
import LandingPage from './components/LandingPage/LandingPage'
import GalleryPage from './components/GalleryPage/GalleryPage'
import QuestionPage from './components/QuestionPage/QuestionPage'
import CelebrationPage from './components/CelebrationPage/CelebrationPage'
import styles from './App.module.css'

const STORAGE_KEY = 'valentine-said-yes'

function App() {
  const [step, setStep] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) === 'true' ? 3 : 0
  })
  const [musicStarted, setMusicStarted] = useState(false)

  const next = useCallback(() => {
    setStep((s) => Math.min(s + 1, 3))
  }, [])

  const handleStart = useCallback(() => {
    setMusicStarted(true)
    next()
  }, [next])

  const handleYes = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, 'true')
    next()
  }, [next])

  useEffect(() => {
    if (step === 3 && localStorage.getItem(STORAGE_KEY) === 'true') {
      setMusicStarted(true)
    }
  }, [step])

  return (
    <div className={styles.app}>
      <FloatingHeartsBackground />
      <MusicController playing={musicStarted} step={step} />
      <AnimatePresence mode="wait">
        {step === 0 && <LandingPage key="landing" onStart={handleStart} />}
        {step === 1 && <GalleryPage key="gallery" onContinue={next} />}
        {step === 2 && <QuestionPage key="question" onYes={handleYes} />}
        {step === 3 && <CelebrationPage key="celebration" />}
      </AnimatePresence>
    </div>
  )
}

export default App
