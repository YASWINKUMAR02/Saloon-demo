import { useState } from 'react'
import styles from './Navbar.module.css'

const nav = [
  { label: 'Services', href: '#services', drop: ['Haircuts & Styling', 'Color & Balayage', 'Treatments', 'Special Occasions'] },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Blog',     href: '#blog' },
  { label: 'About',    href: '#intro',   drop: ['Our Story', 'Meet the Team'] },
  { label: 'Shop',     href: '#contact', drop: ['Hair Care', 'Styling Products', 'Gift Cards'] },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(null)
  const [mobile, setMobile] = useState(false)

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      {/* Brand */}
      <a href="#hero" className={styles.brand}>
        <svg className={styles.brandMark} viewBox="0 0 32 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 1C9.925 1 5 5.925 5 12s4.925 11 11 11 11-4.925 11-11S22.075 1 16 1Z" stroke="white" strokeWidth="1.2" fill="none"/>
          <line x1="16" y1="23" x2="16" y2="51" stroke="white" strokeWidth="1.2"/>
          <line x1="6" y1="38" x2="26" y2="38" stroke="white" strokeWidth="0.8"/>
        </svg>
        <div>
          <span className={styles.name}>Flairs</span>
          <span className={styles.sub}>Signature Salon</span>
        </div>
      </a>

      {/* Desktop links */}
      <ul className={`${styles.links} ${mobile ? styles.mOpen : ''}`}>
        {nav.map(item => (
          <li key={item.label}
            onMouseEnter={() => item.drop && setOpen(item.label)}
            onMouseLeave={() => setOpen(null)}
            className={styles.item}
          >
            <a href={item.href} className={styles.link} onClick={() => setMobile(false)}>
              {item.label}{item.drop && <span className={styles.arrow}>&#8964;</span>}
            </a>
            {item.drop && open === item.label && (
              <ul className={styles.drop}>
                {item.drop.map(d => (
                  <li key={d}><a href={item.href} className={styles.dropLink} onClick={() => setMobile(false)}>{d}</a></li>
                ))}
              </ul>
            )}
          </li>
        ))}
        <li className={styles.mobileBookItem}>
          <a href="#send-message" className={styles.mobileBook} onClick={() => setMobile(false)}>Book Now</a>
        </li>
      </ul>

      {/* Book Now — scroll to Send a message */}
      <a href="#send-message" className={styles.book}>Book Now</a>

      {/* Hamburger */}
      <button
        className={`${styles.ham} ${mobile ? styles.hamOpen : ''}`}
        onClick={() => setMobile(m => !m)}
        aria-label={mobile ? 'Close menu' : 'Open menu'}
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
