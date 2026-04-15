import styles from './Features.module.css'

const features = [
  {
    icon: '🗺️',
    color: 'orange',
    title: 'Live Issue Map',
    desc: 'View all reported issues on an interactive map, clustered by ward and category for quick triage.',
  },
  {
    icon: '📊',
    color: 'green',
    title: 'Analytics & Reports',
    desc: 'Track resolution times, ward-wise performance, and issue trends. Generate PDF reports for council meetings.',
  },
  {
    icon: '🔔',
    color: 'orange',
    title: 'Auto-assignment & Alerts',
    desc: 'Issues are automatically routed to the right department. Teams get instant notifications with full details.',
  },
  {
    icon: '💬',
    color: 'green',
    title: 'Citizen Communication',
    desc: 'Update citizens directly through the app — keep them informed without phone calls or emails.',
  },
]

const tableRows = [
  { issue: '🕳️ Pothole – MG Rd', ward: 'Ward 8', priority: 'High', priorityColor: 'var(--orange)', status: 'Pending', statusStyle: {} },
  { issue: '🗑️ Garbage Dump',     ward: 'Ward 12', priority: 'Med',  priorityColor: '#F0A500',       status: 'In Progress', statusStyle: { background: '#FFF8E6', color: '#D4860A' } },
  { issue: '💧 Water Leak',        ward: 'Ward 3',  priority: 'High', priorityColor: 'var(--orange)', status: 'Resolved', statusStyle: { background: 'var(--green-lt)', color: 'var(--green)' } },
  { issue: '💡 Streetlight Out',   ward: 'Ward 6',  priority: 'Low',  priorityColor: 'var(--gray-500)', status: 'Pending', statusStyle: {} },
]

export default function Features() {
  return (
    <section className={styles.featuresSection} id="features">
      <div className={styles.featuresLayout}>
        {/* Left */}
        <div className="fade-in">
          <span className="section-label">Authority Dashboard</span>
          <h2 className="section-title">Powerful tools for municipal teams</h2>
          <p className="section-sub">
            Authorities get a dedicated web dashboard to manage, prioritize, and resolve civic issues efficiently.
          </p>
          <div className={styles.featuresList}>
            {features.map((f, i) => (
              <div className={styles.featureItem} key={i}>
                <div className={`${styles.featureIcon} ${f.color === 'orange' ? styles.fiOrange : styles.fiGreen}`}>
                  {f.icon}
                </div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dashboard Preview */}
        <div className={`${styles.dashboardPreview} fade-in`}>
          <div className={styles.dashHeader}>
            <div className={styles.dashDot} style={{ background: '#E85555' }} />
            <div className={styles.dashDot} style={{ background: '#F0A500' }} />
            <div className={styles.dashDot} style={{ background: '#3A8A4A' }} />
            <span className={styles.dashTitle}>Authority Dashboard – Mysuru Municipal</span>
          </div>
          <div className={styles.dashBody}>
            <div className={styles.dashStats}>
              <div className={styles.dashStat}>
                <div className={styles.num} style={{ color: 'var(--orange)' }}>48</div>
                <div className={styles.lbl}>Open Issues</div>
              </div>
              <div className={styles.dashStat}>
                <div className={styles.num} style={{ color: '#F0A500' }}>12</div>
                <div className={styles.lbl}>In Progress</div>
              </div>
              <div className={styles.dashStat}>
                <div className={styles.num} style={{ color: 'var(--green)' }}>186</div>
                <div className={styles.lbl}>Resolved</div>
              </div>
            </div>
            <table className={styles.dashTable}>
              <thead>
                <tr>
                  <th>Issue</th>
                  <th>Ward</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i}>
                    <td>{row.issue}</td>
                    <td>{row.ward}</td>
                    <td style={{ color: row.priorityColor, fontWeight: 600 }}>{row.priority}</td>
                    <td>
                      <span className="status-pill" style={row.statusStyle as React.CSSProperties}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}