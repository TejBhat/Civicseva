import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Left: Content */}
      <div className={styles.heroContent}>
        <div className={styles.heroBadge}>
          <span className={styles.dot}></span>
          Now live across Karnataka
        </div>
        <h1 className={styles.heroTitle}>
          Serving the <span className={styles.accentOrange}>community</span>
          <br />
          by improving <span className={styles.accentGreen}>civic issues</span>
        </h1>
        <p className={styles.heroSub}>
          CivicSeva bridges citizens and local authorities — report potholes,
          broken streetlights, water leaks, and garbage dumping with just your
          phone. Track every issue until it's fixed.
        </p>
        <div className={styles.heroCta}>
          <a href="#download" className={styles.btnPrimary}>Download the App</a>
          <a href="#how-it-works" className={styles.btnSecondary}>See How It Works →</a>
        </div>
        <div className={styles.heroStats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>2,400+</span>
            <span className={styles.statLabel}>Issues Reported</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>78%</span>
            <span className={styles.statLabel}>Resolution Rate</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>12</span>
            <span className={styles.statLabel}>Cities Active</span>
          </div>
        </div>
      </div>

      {/* Right: Phone Mockup */}
      <div className={styles.heroVisual}>
        <div className={styles.phoneMockup}>
          <div className={styles.phoneScreen}>
            <div className={styles.phoneStatus}>
              <span>CivicSeva</span>
              <span>🔔 3</span>
            </div>
            <div className={styles.phoneContent}>
              <div className={styles.phoneCard}>
                <div className={styles.phoneCardTitle}>🕳️ Pothole on MG Road</div>
                <div className={styles.phoneCardMeta}>
                  <span>📍 Mysuru</span><span>2h ago</span>
                </div>
                <span className="status-pill">Pending</span>
                <div className={styles.phoneImgPlaceholder} style={{ marginTop: '6px' }}>
                  <div className={styles.imgLabel}>
                    <span>📷</span>
                    <span>[ Add image here ]</span>
                  </div>
                </div>
              </div>
              <div className={`${styles.phoneCard} ${styles.green}`}>
                <div className={styles.phoneCardTitle}>💧 Water Leak – 5th Cross</div>
                <div className={styles.phoneCardMeta}>
                  <span>📍 Bengaluru</span><span>1d ago</span>
                </div>
                <span className="status-pill resolved">Resolved ✓</span>
              </div>
              <div className={styles.phoneCard}>
                <div className={styles.phoneCardTitle}>🗑️ Garbage Dump – Ward 12</div>
                <div className={styles.phoneCardMeta}>
                  <span>📍 Hubli</span><span>3h ago</span>
                </div>
                <span className="status-pill">In Progress</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating cards */}
        <div className={`${styles.floatingCard} ${styles.card1}`}>
          <div className={`${styles.fcIcon} ${styles.fiGreen}`}>✅</div>
          <div className={styles.fcText}>
            <div className={styles.fcTitle}>Issue Resolved!</div>
            <div className={styles.fcSub}>Pothole filled in 48h</div>
          </div>
        </div>
        <div className={`${styles.floatingCard} ${styles.card2}`}>
          <div className={`${styles.fcIcon} ${styles.fiOrange}`}>📍</div>
          <div className={styles.fcText}>
            <div className={styles.fcTitle}>Location Captured</div>
            <div className={styles.fcSub}>GPS accuracy: ±3m</div>
          </div>
        </div>
      </div>
    </section>
  )
}