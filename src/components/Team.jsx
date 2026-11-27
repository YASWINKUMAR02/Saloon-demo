import styles from './Team.module.css'
import team1Img from '../assets/team-1.jpg'
import team2Img from '../assets/team-2.jpg'
import team3Img from '../assets/team-3.jpg'
import team4Img from '../assets/team-4.jpg'

const team = [
  { name: 'Flair Vasquez',  title: 'Founder & Creative Director', img: team1Img, years: '20 years' },
  { name: 'Arjun Mehra',    title: 'Master Stylist',              img: team2Img, years: '12 years' },
  { name: 'Sophia Laurent', title: 'Color Specialist',            img: team3Img, years: '9 years'  },
  { name: 'Marcus Osei',    title: 'Treatment Expert',            img: team4Img, years: '7 years'  },
]

export default function Team() {
  return (
    <section id="team" className={styles.team}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 className={styles.heading}>Our Team</h2>
        </div>
        <div className={styles.grid}>
          {team.map(m => (
            <div key={m.name} className={styles.member}>
              <div className={styles.portrait}>
                <img src={m.img} alt={m.name} loading="lazy" />
              </div>
              <div className={styles.info}>
                <span className={styles.memberName}>{m.name}</span>
                <span className={styles.memberTitle}>{m.title}</span>
                <span className={styles.memberYears}>{m.years} experience</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
