import { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar/Navbar';
import HeroHeader from './components/HeroHeader/HeroHeader';
import SkillsSection from './components/SkillsSection/SkillsSection';
import ContactSection from './components/ContactSection/ContactSection';
import Footer from './components/Footer/Footer';
import './styles/global.css';

const SECTIONS = ['header', 'skills', 'contact'];

export default function App() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeIndexRef = useRef(0);
    const isAnimatingRef = useRef(false);
    const touchStartYRef = useRef(0);

    const goToSlide = useCallback((index) => {
        if (index < 0 || index >= SECTIONS.length || isAnimatingRef.current) return;

        isAnimatingRef.current = true;
        activeIndexRef.current = index;
        setActiveIndex(index);

        setTimeout(() => {
            isAnimatingRef.current = false;
        }, 800);
    }, []);

    // مدیریت اسکرول موس و تاچ‌پد (دسکتاپ)
    useEffect(() => {
        const handleWheel = (e) => {
            e.preventDefault();
            if (isAnimatingRef.current) return;
            if (Math.abs(e.deltaY) < 15) return;

            if (e.deltaY > 0) {
                goToSlide(activeIndexRef.current + 1);
            } else {
                goToSlide(activeIndexRef.current - 1);
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        return () => window.removeEventListener('wheel', handleWheel);
    }, [goToSlide]);

    // مدیریت سوایپ در موبایل و تبلت
    useEffect(() => {
        const handleTouchStart = (e) => {
            touchStartYRef.current = e.touches[0].clientY;
        };

        const handleTouchMove = (e) => {
            if (e.cancelable) e.preventDefault();
        };

        const handleTouchEnd = (e) => {
            if (isAnimatingRef.current) return;
            const touchEndY = e.changedTouches[0].clientY;
            const diffY = touchStartYRef.current - touchEndY;

            if (Math.abs(diffY) < 30) return;

            if (diffY > 0) {
                goToSlide(activeIndexRef.current + 1);
            } else {
                goToSlide(activeIndexRef.current - 1);
            }
        };

        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: false });
        window.addEventListener('touchend', handleTouchEnd, { passive: true });

        return () => {
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
        };
    }, [goToSlide]);

    return (
        <>
            <Navbar
                activeSection={SECTIONS[activeIndex]}
                isScrolled={activeIndex > 0}
                onNavigate={(sectionId) => {
                    const targetIdx = SECTIONS.indexOf(sectionId);
                    if (targetIdx !== -1) goToSlide(targetIdx);
                }}
            />

            <main
                className="pages-wrapper"
                style={{
                    transform: `translate3d(0, -${activeIndex * 100}dvh, 0)`
                }}
            >
                <section className="page-slide" id="header">
                    <HeroHeader isActive={activeIndex === 0} />
                </section>
                <section className="page-slide" id="skills">
                    <SkillsSection isActive={activeIndex === 1} />
                </section>

                {/* اسلاید سوم شامل Contact و Footer با فاصله استاندارد زیر هم */}
                <section className="page-slide contactSlide" id="contact">
                    <div className="contactFooterWrapper">
                        <ContactSection isActive={activeIndex === 2} />
                        <Footer isActive={activeIndex === 2} />
                    </div>
                </section>
            </main>
        </>
    );
}