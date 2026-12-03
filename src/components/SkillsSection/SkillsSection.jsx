import { useEffect, useRef, useState } from 'react';
import glassStyles from '../../styles/GlassContainer.module.css';
import styles from './SkillsSection.module.css';

const fallbackData = [
    {
        id: 'frontend',
        slug: 'frontend',
        label: 'Frontend',
        skills: [
            { name: 'React.js', level: 'Expert', percent: 95 },
            { name: 'JavaScript (ES6+)', level: 'Advanced', percent: 90 },
            { name: 'Vite & Architecture', level: 'Advanced', percent: 88 },
            { name: 'HTML5 & Semantic Web', level: 'Expert', percent: 96 },
        ],
    },
    {
        id: 'ui',
        slug: 'ui',
        label: 'UI & Styling',
        skills: [
            { name: 'CSS Modules / Architecture', level: 'Expert', percent: 95 },
            { name: 'Responsive & Mobile-First', level: 'Expert', percent: 96 },
            { name: 'Liquid Glass & Micro-UI', level: 'Advanced', percent: 92 },
            { name: 'Tailwind CSS', level: 'Advanced', percent: 85 },
        ],
    },
    {
        id: 'tools',
        slug: 'tools',
        label: 'Backend & Tools',
        skills: [
            { name: 'Python & Data Scripts', level: 'Advanced', percent: 86 },
            { name: 'RESTful APIs', level: 'Advanced', percent: 88 },
            { name: 'Git & GitHub', level: 'Advanced', percent: 90 },
            { name: 'Linux & Server Setup', level: 'Intermediate', percent: 80 },
        ],
    },
];

export default function SkillsSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('frontend');
    const [skillCategories, setSkillCategories] = useState(fallbackData);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/skills/')
            .then((r) => r.json())
            .then((data) => {
                if (Array.isArray(data) && data.length) {
                    setSkillCategories(data);
                    setActiveTab(data[0].slug);
                }
            })
            .catch((err) => console.log('backend not reachable, using fallback:', err));
    }, []);

    const currentCategory =
        skillCategories.find((cat) => (cat.slug || cat.id) === activeTab) || skillCategories[0];

    if (!currentCategory) return null;

    return (
        <div
            ref={sectionRef}
            className={`${glassStyles.glassContainer} ${glassStyles.pageSection} ${
                isVisible ? glassStyles.pageVisible : ''
            } ${styles.skillsContainer}`}
        >
            <div className={styles.topBar}>
                <div className={styles.headerText}>
                    <span className={glassStyles.sectionTag}>Capabilities</span>
                    <h2 className={glassStyles.heading}>Technical Stack</h2>
                </div>

                <div className={styles.tabGroup} role="tablist" aria-label="Skill categories">
                    {skillCategories.map((cat) => {
                        const slug = cat.slug || cat.id;
                        const isActive = slug === activeTab;
                        return (
                            <button
                                key={slug}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveTab(slug)}
                                className={`${styles.tabBtn} ${isActive ? styles.tabActive : ''}`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div key={activeTab} className={styles.skillsList}>
                {currentCategory.skills.map((skill, index) => (
                    <div
                        key={skill.name}
                        className={`${styles.skillItem} ${isVisible ? styles.itemEnter : ''}`}
                        style={{ animationDelay: `${index * 65}ms` }}
                    >
                        <div className={styles.itemHeader}>
                            <span className={styles.skillName}>{skill.name}</span>
                            <span className={styles.skillBadge}>{skill.level}</span>
                        </div>
                        <div className={styles.progressTrack}>
                            <div
                                className={styles.progressFill}
                                style={{ width: isVisible ? `${skill.percent}%` : '0%' }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}