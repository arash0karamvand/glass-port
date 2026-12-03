import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import glassStyles from '../../styles/GlassContainer.module.css';
import styles from './ContactSection.module.css';

export default function ContactSection() {
    const { ref, isVisible } = useInView();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('/api/contact/', {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify(formData)
        }).catch(err => console.log(err));
        setFormData({ name:'', email:'', message:'' });
    };

    return (
        <section
            ref={ref}
            id="contact"
            className={`${glassStyles.glassContainer} ${glassStyles.pageSection} ${
                isVisible ? glassStyles.pageVisible : ''
            }`}
        >
            <div className={styles.contactLayout}>
                <div className={styles.contactInfo}>
                    <span className={glassStyles.sectionTag}>Get in Touch</span>
                    <h2 className={glassStyles.heading}>Let&apos;s Build Something Great Together</h2>
                    <p className={glassStyles.sectionDesc}>
                        Have a project in mind, looking for a full-stack developer, or just want to say hi? Feel free to reach out!
                    </p>

                    <div className={styles.contactLinks}>
                        <a href="mailto:arash@example.com" className={styles.contactItem}>
                            <span className={styles.contactIcon}>✉️</span>
                            <div>
                                <small>Email</small>
                                <p>arash@example.com</p>
                            </div>
                        </a>

                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            className={styles.contactItem}
                        >
                            <span className={styles.contactIcon}>💻</span>
                            <div>
                                <small>GitHub</small>
                                <p>github.com/arashkaramvand</p>
                            </div>
                        </a>

                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            className={styles.contactItem}
                        >
                            <span className={styles.contactIcon}>🔗</span>
                            <div>
                                <small>LinkedIn</small>
                                <p>linkedin.com/in/arashkaramvand</p>
                            </div>
                        </a>
                    </div>
                </div>

                <form className={styles.contactForm} onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="name">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="3"
                            placeholder="Tell me about your project..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className={`${glassStyles.btnPrimary} ${styles.submitBtn}`}>
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}