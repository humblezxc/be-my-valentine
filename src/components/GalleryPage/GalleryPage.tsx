import { motion } from 'motion/react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow, Autoplay, Pagination } from 'swiper/modules'
import { photoUrls } from '../../config'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import styles from './GalleryPage.module.css'

interface Props {
  onContinue: () => void
}

function GalleryPage({ onContinue }: Props) {
  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className={styles.title}>Our Memories 💕</h2>
      <div className={styles.swiperWrapper}>
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          loop={photoUrls.length > 2}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          className={styles.swiper}
        >
          {photoUrls.map((url, i) => (
            <SwiperSlide key={i} className={styles.slide}>
              <img
                src={url}
                alt={`Memory ${i + 1}`}
                className={styles.photo}
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <motion.button
        className={styles.button}
        onClick={onContinue}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Continue 💝
      </motion.button>
    </motion.div>
  )
}

export default GalleryPage
