import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ activeSection, isScrolled, onNavigate }) {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/profile/')
            .then((res) => res.json())
            .then((data) => setProfile(data));
    }, []);

    const avatarSrc = profile?.avatar
        ? `http://127.0.0.1:8000${profile.avatar}`
        : '/assets/Gemini_Generated_Image_p3gruap3gruap3gr.jpg';

    const handleLinkClick = (e, sectionId) => {
        e.preventDefault();
        if (onNavigate) onNavigate(sectionId);
    };

    return (
        <nav className={styles.nav}>
            <div className={`${styles.profile} ${isScrolled ? styles.scrolled : ''}`}>
                <img
                    src={avatarSrc}
                    alt={profile?.name || 'Arash Karamvand'}
                    className={styles.profileImg}
                />
                <span className={styles.profileName}>
                    {profile?.name || 'Arash Karamvand'}
                </span>
            </div>

            <ul className={styles.menu}>
                <li className={styles.menuItem}>
                    <a
                        href="#header"
                        onClick={(e) => handleLinkClick(e, 'header')}
                        className={activeSection === 'header' ? styles.activeLink : ''}
                    >
                        Home
                    </a>
                </li>
                <span className={styles.divider}>/</span>
                <li className={styles.menuItem}>
                    <a
                        href="#skills"
                        onClick={(e) => handleLinkClick(e, 'skills')}
                        className={activeSection === 'skills' ? styles.activeLink : ''}
                    >
                        Skills
                    </a>
                </li>
                <span className={styles.divider}>/</span>
                <li className={styles.menuItem}>
                    <a
                        href="#contact"
                        onClick={(e) => handleLinkClick(e, 'contact')}
                        className={activeSection === 'contact' ? styles.activeLink : ''}
                    >
                        Contact
                    </a>
                </li>
            </ul>
        </nav>
    );
}