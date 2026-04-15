import styles from './Issues.module.css'

interface IssueCard {
  icon: string
  title: string
  location: string
  time: string
  tagClass: string
  tagLabel: string
  progressClass: string
  progressWidth: string
  progressText: string
  progressPct: string
  placeholder: string
}

const issues: IssueCard[] = [
  {
    icon: '🕳️',
    title: 'Large Pothole – MG Road Junction',
    location: '📍 Mysuru, Ward 8',
    time: '🕐 Reported 2h ago',
    tagClass: styles.tagPending,
    tagLabel: '● Pending',
    progressClass: styles.fillOrange,
    progressWidth: '15%',
    progressText: 'Pending review',
    progressPct: '15%',
    placeholder: '[ Add pothole image here ]',
  },
  {
    icon: '🗑️',
    title: 'Illegal Garbage Dump – Near School',
    location: '📍 Bengaluru, Whitefield',
    time: '🕐 Reported 1d ago',
    tagClass: styles.tagProgress,
    tagLabel: '● In Progress',
    progressClass: styles.fillYellow,
    progressWidth: '55%',
    progressText: 'Cleanup team assigned',
    progressPct: '55%',
    placeholder: '[ Add garbage dump image here ]',
  },
  {
    icon: '💡',
    title: 'Broken Streetlight – 5th Main',
    location: '📍 Mangaluru',
    time: '🕐 Fixed in 36 hours',
    tagClass: styles.tagResolved,
    tagLabel: '✓ Resolved',
    progressClass: styles.fillGreen,
    progressWidth: '100%',
    progressText: 'Resolved ✓',
    progressPct: '100%',
    placeholder: '[ Add streetlight image here ]',
  },
]

export default function Issues() {
  return (
    <section className={styles.issuesSection} id="issues">
      <div className="fade-in">
        <span className="section-label">What citizens report</span>
        <h2 className="section-title">Real Issues, Real Impact</h2>
        <p className="section-sub">
          Every issue reported on CivicSeva is tracked publicly, keeping authorities accountable.
        </p>
      </div>
      <div className={`${styles.issuesGrid} fade-in`}>
        {issues.map((issue, i) => (
          <div className={styles.issueCard} key={i}>
            <div className={styles.issueImg}>
              <div className={styles.imgLabel}>
                <span className={styles.imgIcon}>{issue.icon}</span>
                <span>{issue.placeholder}</span>
              </div>
              <span className={`${styles.issueTag} ${issue.tagClass}`}>
                {issue.tagLabel}
              </span>
            </div>
            <div className={styles.issueBody}>
              <div className={styles.issueTitle}>{issue.title}</div>
              <div className={styles.issueMeta}>
                <span>{issue.location}</span>
                <span>{issue.time}</span>
              </div>
              <div className={styles.issueProgress}>
                <div className={styles.progressBar}>
                  <div
                    className={`${styles.progressFill} ${issue.progressClass}`}
                    style={{ width: issue.progressWidth }}
                  />
                </div>
                <div className={styles.progressLabel}>
                  <span>{issue.progressText}</span>
                  <span>{issue.progressPct}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}