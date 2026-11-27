import styles from './Testimonials.module.css'

const reviews = [
  {
    text: 'The best salon experience I have had in years. Flair understood exactly what I was looking for — my balayage looks completely natural and I get compliments every day.',
    name: 'Priya S.',
    service: 'Custom Balayage',
  },
  {
    text: 'Arjun spent over an hour on my haircut. That kind of attention is rare. It is the most precise cut of my life and I will not be going anywhere else.',
    name: 'James T.',
    service: 'Precision Haircut',
  },
  {
    text: 'Sophia took real care of my hair health throughout the keratin process. The results lasted months. This is the kind of experience you want from a salon.',
    name: 'Lena M.',
    service: 'Keratin Treatment',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>What clients say</h2>
        <div className={styles.list}>
          {reviews.map((r, i) => (
            <blockquote key={i} className={styles.quote}>
              <p className={styles.text}>{r.text}</p>
              <footer className={styles.author}>
                <span className={styles.name}>{r.name}</span>
                <span className={styles.service}>{r.service}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
