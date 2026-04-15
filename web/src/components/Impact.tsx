import styles from './Impact.module.css'

const cards = [
  { icon: '🕳️', num: '1,240', color: 'orange', desc: 'Potholes reported and tracked across Karnataka' },
  { icon: '♻️', num: '620+',  color: 'green',  desc: 'Garbage dump sites cleaned up after citizen reports' },
  { icon: '⚡', num: '48h',   color: 'orange', desc: 'Average resolution time for high-priority issues' },
  { icon: '🏘️', num: '12',    color: 'green',  desc: 'Cities and municipalities now using CivicSeva' },
]

export default function Impact() {
  return (
    <section className={styles.impactSection} id="impact">
      <div className="center fade-in">
        <span className={styles.sectionLabel}>Our Impact</span>
        <h2 className={styles.sectionTitle}>Making Cities Better, Together</h2>
        <p className={styles.sectionSub}>
          Every report filed is a step toward a cleaner, safer, and more accountable India.
        </p>
      </div>
      <div className={`${styles.impactGrid} fade-in`}>
        {cards.map((c, i) => (
          <div className={styles.impactCard} key={i}>
            <div className={styles.impactIcon}>{c.icon}</div>
            <div className={`${styles.impactNum} ${c.color === 'orange' ? styles.orange : styles.green}`}>
              {c.num}
            </div>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}