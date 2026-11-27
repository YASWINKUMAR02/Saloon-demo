import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.inner}>

        <div className={styles.left}>
          <h2 className={styles.heading}>Contact</h2>
          <div className={styles.block}>
            <span className={styles.label}>Address</span>
            <p>No. 14, Bharathipuram, Avinashi Rd,<br />opp. to Pressana Honda Service Centre,<br />Lakshmi Mills, Coimbatore, Tamil Nadu 641037</p>
          </div>
          <div className={styles.block}>
            <span className={styles.label}>Hours</span>
            <p>Closes 9 PM</p>
          </div>
          <div className={styles.block}>
            <span className={styles.label}>Phone</span>
            <p><a href="tel:7356970044">73569 70044</a></p>
          </div>
          <div className={styles.bookNote}>
            <p>
              Beauty salon offering customized haircuts, styling, and hair coloring services.
              For color corrections, extensions, or bridal consultations, please call us directly.
            </p>
            <a href="#send-message" className={styles.bookBtn}>Book Online</a>
          </div>
        </div>

        <div id="send-message" className={styles.right}>
          <form className={styles.form} onSubmit={e => e.preventDefault()}>
            <p className={styles.formTitle}>Send a message</p>
            <div className={styles.row}>
              <label>
                <span>Name</span>
                <input type="text" placeholder="Your name" required />
              </label>
              <label>
                <span>Phone Number</span>
                <input type="tel" placeholder="Your phone number" required />
              </label>
            </div>
            <label>
              <span>Message</span>
              <textarea rows={6} placeholder="Tell us what you are looking for..." required />
            </label>
            <button type="submit" className={styles.send}>Send Message</button>
          </form>
        </div>

      </div>
    </section>
  )
}
