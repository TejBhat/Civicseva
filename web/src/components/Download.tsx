import styles from './Download.module.css'

export default function Download() {
  return (
    <section className={styles.downloadSection} id="download">
      <div className={`${styles.downloadCard} fade-in`}>
        <h2>Your city. Your voice.<br />Your CivicSeva.</h2>
        <p>
          Join thousands of citizens already making their neighbourhoods better.
          Download the app, report your first issue in under 60 seconds.
        </p>
        <div className={styles.storeButtons}>
          <a href="#" className={styles.storeBtn}>
            <span className={styles.sIcon}></span>
            <div className={styles.sText}>
              <div className={styles.sSub}>Get it on</div>
              <div className={styles.sName}>Google Play</div>
            </div>
          </a>
          <a href="#" className={styles.storeBtn}>
            <span className={styles.sIcon}></span>
            <div className={styles.sText}>
              <div className={styles.sSub}>Download on the</div>
              <div className={styles.sName}>App Store</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}