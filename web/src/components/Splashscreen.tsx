import styles from './Splashscreen.module.css';

const SplashScreen = () => {
  return (
    <div className={styles.splashWrapper}>
      <div className={styles.content}>
        <div className={styles.logoIcon}>🏛️</div>
        <h1 className={styles.title}>Civic<span>Seva</span></h1>
        <p className={styles.motto}>Serving the community, one report at a time.</p>
        <div className={styles.loaderBar}>
          <div className={styles.progress}></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;