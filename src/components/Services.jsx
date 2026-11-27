import styles from './Services.module.css'

const services = [
  {
    group: 'Haircuts & Styling',
    items: [
      { name: 'Precision Haircut', price: 'From ₹500', note: '60 min' },
      { name: 'Barber Cut', price: 'From ₹300', note: '45 min' },
      { name: "Children's Cut", price: 'From ₹250', note: '45 min' },
      { name: 'Shampoo & Blowout', price: 'From ₹400', note: '45 min' },
      { name: 'Bang / Neck Trim', price: '₹150', note: '15 min' },
    ],
  },
  {
    group: 'Colour',
    items: [
      { name: 'Custom Balayage', price: 'From ₹3,500', note: '3 hrs' },
      { name: 'Single-Process Colour', price: 'From ₹1,500', note: '2 hrs' },
      { name: 'Highlights & Foils', price: 'From ₹2,500', note: '2.5 hrs' },
      { name: 'Gloss & Toner', price: 'From ₹800', note: '45 min' },
      { name: 'Colour Correction', price: 'Consultation', note: 'Varies' },
    ],
  },
  {
    group: 'Treatments',
    items: [
      { name: 'Keratin Treatment', price: 'From ₹4,000', note: '3.5 hrs' },
      { name: 'Keratin Express', price: 'From ₹2,500', note: '2 hrs' },
      { name: 'Bond Repair Treatment', price: 'From ₹800', note: 'Add-on' },
      { name: 'Perm / Body Wave', price: 'From ₹2,000', note: '2.5 hrs' },
      { name: 'Deep Conditioning', price: 'From ₹600', note: '30 min' },
    ],
  },
  {
    group: 'Special',
    items: [
      { name: 'Bridal Styling', price: 'From ₹5,000', note: 'Consultation' },
      { name: 'Updo / Event Style', price: 'From ₹2,000', note: '90 min' },
      { name: 'Braiding', price: 'From ₹1,000', note: '60 min' },
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.head}>
        <h2 className={styles.heading}>Services</h2>
        <p className={styles.note}>
          For major transformations, extensions, or exceptionally thick or long hair,
          please call us directly so we can book you correctly.
        </p>
      </div>

      <div className={styles.table}>
        {services.map(group => (
          <div key={group.group} className={styles.group}>
            <h3 className={styles.groupName}>{group.group}</h3>
            {group.items.map(item => (
              <div key={item.name} className={styles.row}>
                <span className={styles.svcName}>{item.name}</span>
                <span className={styles.dots} aria-hidden="true" />
                <span className={styles.svcMeta}>
                  <span className={styles.svcNote}>{item.note}</span>
                  <span className={styles.svcPrice}>{item.price}</span>
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
