import styles from './Hero.module.css'
import heroImg from '../assets/hero-salon.jpg'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Layered city silhouette background */}
      <div className={styles.cityBg} aria-hidden="true">
        <svg className={styles.citySvg} viewBox="0 0 1440 540" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
          <polygon fill="#252525" opacity="0.6" points="
            0,540 0,370 30,370 30,340 60,340 60,300 90,300 90,260 110,260 110,220
            130,220 130,260 150,260 150,240 170,240 170,280 200,280 200,240 220,240
            220,200 240,200 240,220 260,220 260,180 280,180 280,150 300,150 300,120
            320,120 320,100 340,100 340,80 360,80 360,100 370,100 370,80 380,80
            380,100 400,100 400,130 420,130 420,100 440,100 440,80 460,80 460,60
            470,60 470,40 480,40 480,20 490,20 490,40 500,40 500,80 520,80 520,60
            540,60 540,80 560,80 560,100 580,100 580,80 600,80 600,60 620,60 620,40
            640,40 640,60 660,60 660,80 680,80 680,100 700,100 700,80 720,80 720,100
            740,100 740,120 760,120 760,140 780,140 780,160 800,160 800,140 820,140
            820,120 840,120 840,140 860,140 860,160 880,160 880,180 900,180 900,200
            920,200 920,220 940,220 940,200 960,200 960,220 980,220 980,240 1000,240
            1000,220 1020,220 1020,200 1040,200 1040,230 1060,230 1060,260 1080,260
            1080,280 1100,280 1100,300 1120,300 1120,280 1140,280 1140,260 1160,260
            1160,290 1180,290 1180,310 1200,310 1200,290 1220,290 1220,310 1240,310
            1240,330 1260,330 1260,310 1280,310 1280,340 1300,340 1300,360 1320,360
            1320,340 1340,340 1340,360 1360,360 1360,380 1380,380 1380,360 1400,360
            1400,380 1440,380 1440,540
          "/>
        </svg>
      </div>

      {/* Overlay gradients */}
      <div className={styles.gradLeft} />
      <div className={styles.gradBottom} />

      {/* Floating salon interior photo — right side */}
      <div className={styles.photo}>
        <img src={heroImg} alt="Flairs Signature Salon interior" />
      </div>

      {/* Text block — left side */}
      <div className={styles.content}>
        <h1 className={styles.h1}>
          FLAIRS<br />SIGNATURE
        </h1>
        <p className={styles.sub}>Salon &mdash; Coimbatore</p>
        <a href="#send-message" className={styles.cta}>Book Now</a>
      </div>
    </section>
  )
}
