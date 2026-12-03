import { useState, useEffect } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/footer/')
            .then((res) => res.json())
            .then((d) => setData(d))
            .catch((err) => console.log('backend not reachable:', err));
    }, []);

    return (
        <footer className={styles.footer}>
            <p>© {data?.year || 2026} {data?.name || 'Arash Karamvand'}. {data?.suffix || 'Crafted with clean code & Liquid Glass.'}</p>
        </footer>
    );
}