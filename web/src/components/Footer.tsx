import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.tricolorBar} />
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <div className={styles.brandName}>
            Civic<span>Seva</span>
          </div>
          <p>
            A citizen-first platform for reporting and resolving local civic issues.
            Building accountable, responsive cities across India.
          </p>
        </div>
        <div className={styles.footerCol}>
          <h4>Product</h4>
          <a href="#">How It Works</a>
          <a href="#">Report an Issue</a>
          <a href="#">Track Status</a>
          <a href="#">For Authorities</a>
        </div>
        <div className={styles.footerCol}>
          <h4>Issue Types</h4>
          <a href="#">Potholes</a>
          <a href="#">Garbage</a>
          <a href="#">Water Leaks</a>
          <a href="#">Streetlights</a>
        </div>
        <div className={styles.footerCol}>
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© 2026 CivicSeva. Made in India.</span>
        <span>Serving the community by improving civic issues</span>
      </div>
    </footer>
  )
}