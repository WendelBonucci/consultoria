"use client"
import { useEffect } from 'react'
import styles from './Footer.module.css'
import Link from 'next/link'
import Aos from 'aos'
import 'aos/dist/aos.css'

export default function Footer() {
    useEffect(() => {
        Aos.init({
            duration: 700,
            easing: 'ease-in-out',
            once: true,
        })

        Aos.refresh()
    }, [])
    return (
        <footer className={styles.Footer}>
            <div
                className={styles.contentFooter}
                data-aos="fade-up"
                data-aos-delay={80}
            >
                <h1 className={styles.titleFooter}>© 2026 Lareska Sampaio. Todos os direitos reservados.</h1>
                <h1 className={styles.titleFooter}>Site desenvolvido por <Link href='https://portfoliowendelldev.vercel.app/' target='_blank' className={styles.linkFooter}>Wendell Bonucci</Link></h1>
            </div>
        </footer>
    )
}