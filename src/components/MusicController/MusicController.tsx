import { useEffect, useRef, useState } from 'react'
import { Howl } from 'howler'
import { musicUrl } from '../../config'
import styles from './MusicController.module.css'

interface Props {
  playing: boolean
  step: number
}

const VOLUME_MAP: Record<number, number> = {
  0: 0,
  1: 0.5,
  2: 0.6,
  3: 0.75,
}

function MusicController({ playing, step }: Props) {
  const howlRef = useRef<Howl | null>(null)
  const startedRef = useRef(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const howl = new Howl({
      src: [musicUrl],
      loop: true,
      volume: 0,
      html5: true,
      preload: true,
    })
    howlRef.current = howl

    return () => {
      howl.unload()
      startedRef.current = false
    }
  }, [])

  // Start playback exactly once
  useEffect(() => {
    const howl = howlRef.current
    if (!howl || !playing || startedRef.current) return

    startedRef.current = true
    howl.volume(VOLUME_MAP[step] ?? 0.5)
    howl.play()
  }, [playing, step])

  // Smoothly adjust volume on step/mute changes (but don't restart)
  useEffect(() => {
    const howl = howlRef.current
    if (!howl || !startedRef.current) return

    const target = muted ? 0 : (VOLUME_MAP[step] ?? 0.5)
    howl.fade(howl.volume(), target, 800)
  }, [step, muted])

  const toggle = () => setMuted((m) => !m)

  if (!playing) return null

  return (
    <button
      className={styles.toggle}
      onClick={toggle}
      aria-label={muted ? 'Unmute music' : 'Mute music'}
    >
      {muted ? '🔇' : '🎵'}
    </button>
  )
}

export default MusicController
