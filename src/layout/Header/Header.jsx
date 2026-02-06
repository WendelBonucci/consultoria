"use client"
import { useState, useEffect } from 'react'
import styles from './Header.module.css'
import Logo from './components/Logo/Logo';
import Navigation from './components/Navigation/Navigation';
import Button from './components/Buttons/Button';
import SideBar from './components/SideBar/SideBar';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setIsMobile(window.innerWidth < 748);
    }, []);

    useEffect(() => {
        let scrollTimeout;

        const handScroll = () => {
            if (scrollTimeout) clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                setScrolled(window.scrollY > 20);
            }, 10);
        };

        const handleResize = () => {
            setIsMobile(window.innerWidth < 748);
        };

        window.addEventListener("scroll", handScroll, { passive: true });
        window.addEventListener("resize", handleResize);

        return () => {
            if (scrollTimeout) clearTimeout(scrollTimeout);
            window.removeEventListener("scroll", handScroll);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <header className={`${styles.Header} ${scrolled ? styles.scrollHeader : ''}`} role='banner' id='home'>
            <section className={styles.contentHeader}>
                <Logo />
                <nav className={styles.contentNav} aria-label='Navegação Principal'>
                    {!isMobile && (
                        <>
                            < Navigation />
                            <Button />
                        </>
                    )}
                </nav>
                {isMobile && <SideBar />}
            </section>
        </header>
    )
}
