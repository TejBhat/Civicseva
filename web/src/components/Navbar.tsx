import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <a href="#" className={styles.navLogo}>
        <div className={styles.logoIcon}>🏛️</div>
        <span className={styles.brand}>
          Civic<span className={styles.brandAccent}>Seva</span>
        </span>
      </a>
      <ul className={styles.navLinks}>
        <li><a href="#how-it-works">How It Works</a></li>
        <li><a href="#issues">Issues</a></li>
        <li><a href="#features">For Authorities</a></li>
        <li><a href="#impact">Impact</a></li>
        <li>
          <a href="#download" className={styles.btnDownload}>
            Download App
          </a>
        </li>
      </ul>
    </nav>
  )
}