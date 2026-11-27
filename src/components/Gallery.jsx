import styles from './Gallery.module.css'
import colorImg from '../assets/service-color.jpg'
import cutImg   from '../assets/service-cut.jpg'
import treatImg from '../assets/service-treatment.jpg'
import g1Img    from '../assets/gallery-1.jpg'
import g2Img    from '../assets/gallery-2.jpg'
import g3Img    from '../assets/gallery-3.jpg'

const photos = [
  { src: g1Img,    alt: 'Espresso brunette layered cut', cls: 'wide' },
  { src: colorImg, alt: 'Balayage color'                              },
  { src: cutImg,   alt: 'Precision haircut',             cls: 'tall' },
  { src: treatImg, alt: 'Treatment'                                   },
  { src: g2Img,    alt: 'Keratin gloss finish'                        },
  { src: g3Img,    alt: 'Bridal updo styling'                         },
]

export default function Gallery() {
  return (
    <section id="gallery" className={styles.gallery}>
      <div className={styles.top}>
        <h2 className={styles.heading}>Gallery</h2>
        <a href="#send-message" className={styles.cta}>Book an Appointment</a>
      </div>
      <div className={styles.grid}>
        {photos.map((p, i) => (
          <figure key={i} className={`${styles.cell} ${p.cls ? styles[p.cls] : ''}`}>
            <img src={p.src} alt={p.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  )
}
