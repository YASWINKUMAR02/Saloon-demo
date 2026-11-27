import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.name}>Flairs Signature Salon</span>
            <span className={styles.addr}>No. 14, Bharathipuram, Avinashi Rd, Lakshmi Mills, Coimbatore, Tamil Nadu 641037</span>
          </div>
          <div className={styles.hours}>
            <span>Closes 9 PM</span>
            <span>Customized Haircuts, Styling &amp; Colour</span>
          </div>
          <div className={styles.links}>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#team">Team</a>
            <a href="#contact">Contact</a>
          </div>
          <div className={styles.social}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
