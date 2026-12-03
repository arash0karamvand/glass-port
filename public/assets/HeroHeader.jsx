import glassStyles from '../../styles/GlassContainer.module.css';
import styles from './HeroHeader.module.css';

export default function HeroHeader() {
    return (
        <header id="header" className={`${glassStyles.glassContainer} ${styles.headerContainer}`}>
            <div className={styles.heroContent}>
                <section>
                    <div className={styles.statusBadge}>
                        <span className={styles.pulseDot}></span>
                        Available for new projects
                    </div>
                    <h1 className={styles.title}>Building scalable web apps &amp; modern interfaces.</h1>
                </section>

                <section>
                    <p className={styles.bio}>
                        I&apos;m <strong>Arash Karamvand</strong>, a Full-Stack Developer specializing in
                        Python, Django, and React—crafting high-performance systems with clean architecture.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#contact" className={glassStyles.btnPrimary}>Let&apos;s Talk</a>
                        <a href="#skills" className={styles.btnGlass}>Explore Skills</a>
                    </div>
                </section>
            </div>

            <section className={styles.profileSection}>
                <div className={styles.avatarCard}>
                    <img
                        src="/assets/Gemini_Generated_Image_p3gruap3gruap3gr.jpg"
                        alt="Arash Karamvand"
                        className={styles.heroImg}
                    />
                    <span className={`${styles.floatingTag} ${styles.tag1}`}>Django &amp; React</span>
                    <span className={`${styles.floatingTag} ${styles.tag2}`}>Full-Stack Dev</span>
                </div>
            </section>
        </header>
    );
}