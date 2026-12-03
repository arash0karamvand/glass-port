import { useState, useEffect } from 'react';
import { useInView } from '../../hooks/useInView';
import glassStyles from '../../styles/GlassContainer.module.css';
import styles from './HeroHeader.module.css';

export default function HeroHeader() {
    const { ref, isVisible } = useInView({ threshold: 0.1 });
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/profile/')
            .then((res) => res.json())
            .then((data) => setProfile(data));
    }, []);

    const avatarSrc = profile?.avatar
        ? `http://127.0.0.1:8000${profile.avatar}`
        : '/assets/Gemini_Generated_Image_p3gruap3gruap3gr.jpg';

    return (
        <header
            ref={ref}
            id="header"
            className={`${glassStyles.glassContainer} ${styles.headerContainer} ${glassStyles.pageSection} ${
                isVisible ? glassStyles.pageVisible : ''
            }`}
        >
            <div className={styles.heroContent}>
                <section>
                    <div className={styles.statusBadge}>
                        <span className={styles.pulseDot}></span>
                        {profile?.status_text || 'Available for new projects'}
                    </div>
                    <h1 className={styles.title}>
                        {profile?.title || 'Building scalable web apps & modern interfaces.'}
                    </h1>
                </section>

                <section>
                    <p className={styles.bio}>
                        {profile?.bio || "I'm Arash Karamvand, a Full-Stack Developer..."}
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
                        src={avatarSrc}
                        alt={profile?.name || 'Arash Karamvand'}
                        className={styles.heroImg}
                    />
                    <span className={`${styles.floatingTag} ${styles.tag1}`}>
                        {profile?.floating_tag1 || 'Django & React'}
                    </span>
                    <span className={`${styles.floatingTag} ${styles.tag2}`}>
                        {profile?.floating_tag2 || 'Full-Stack Dev'}
                    </span>
                </div>
            </section>
        </header>
    );
}