/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_VALENTINE_NAME: string
  readonly VITE_GREETING_MESSAGE: string
  readonly VITE_CELEBRATION_MESSAGE: string
  readonly VITE_PHOTO_COUNT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'swiper/css' {
  const content: string
  export default content
}

declare module 'swiper/css/effect-coverflow' {
  const content: string
  export default content
}

declare module 'swiper/css/pagination' {
  const content: string
  export default content
}
