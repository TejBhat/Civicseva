import styles from './HowItWorks.module.css'

const steps = [
  {
    num: '1',
    icon: '📸',
    title: 'Spot & Snap',
    desc: 'Click a photo of any civic issue — pothole, overflowing garbage, broken light, or water leak.',
  },
  {
    num: '2',
    icon: '📍',
    title: 'Pin the Location',
    desc: 'GPS auto-captures your location. Add a short description so authorities know exactly what\'s wrong.',
  },
  {
    num: '3',
    icon: '📤',
    title: 'Submit the Report',
    desc: 'One tap sends your report to the right municipal authority automatically. No calls, no paperwork.',
  },
  {
    num: '4',
    icon: '✅',
    title: 'Track Until Fixed',
    desc: 'Get real-time status updates — Pending → In Progress → Resolved. Know when your street gets fixed.',
  },
]

export default function HowItWorks() {
  return (
    <section className={styles.howItWorks} id="how-it-works">
      <div className="center fade-in">
        <span className="section-label">Simple 4-step process</span>
        <h2 className="section-title">How CivicSeva Works</h2>
        <p className="section-sub">
          From spotting an issue on the road to seeing it fixed — we make civic reporting effortless.
        </p>
      </div>
      <div className={`${styles.steps} fade-in`}>
        {steps.map((s, i) => (
          <div className={styles.step} key={i}>
            <div className={`${styles.stepNum} ${i % 2 === 0 ? styles.orange : styles.green}`}>
              {s.num}
            </div>
            <div className={styles.stepIcon}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}