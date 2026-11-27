import styles from './Intro.module.css'
import introImg from '../assets/intro-salon.jpg'

export default function Intro() {
  return (
    <section id="intro" className={styles.intro}>
      <div className={styles.imgCol}>
        <img src={introImg} alt="Flairs Signature Salon" />
      </div>
      <div className={styles.textCol}>
        <p className={styles.label}>Coimbatore, Tamil Nadu</p>
        <h2 className={styles.heading}>
          Customised haircuts,<br />
          styling &amp; hair colouring
        </h2>
        <p className={styles.body}>
          Flairs Signature Salon is a full-service beauty salon rooted in craft and intention. Our stylists bring years of training to every appointment — whether you are in for a classic cut or a complete colour transformation.
        </p>
        <p className={styles.body}>
          We use professional-grade products chosen for their quality and lasting results, tailored to every hair type and texture.
        </p>
        <div className={styles.links}>
          <a href="#services" className={styles.link}>View Services</a>
          <a href="#contact" className={styles.link}>Contact Us</a>
        </div>
      </div>
    </section>
  )
}
