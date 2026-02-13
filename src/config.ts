const BASE = import.meta.env.BASE_URL

export const config = {
  name: import.meta.env.VITE_VALENTINE_NAME || 'Valentine',
  greetingMessage: import.meta.env.VITE_GREETING_MESSAGE || 'Every moment with you is magical',
  celebrationMessage: import.meta.env.VITE_CELEBRATION_MESSAGE || 'I knew you would say yes!',
  photoCount: parseInt(import.meta.env.VITE_PHOTO_COUNT || '6', 10),
}

export const photoUrls = Array.from(
  { length: config.photoCount },
  (_, i) => `${BASE}photos/${i + 1}.jpg`
)

export const musicUrl = `${BASE}music/song.mp3`
