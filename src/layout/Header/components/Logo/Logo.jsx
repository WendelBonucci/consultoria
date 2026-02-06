import React from 'react'
import styles from './Logo.module.css'
import Image from 'next/image'
import Link from 'next/link'

export default function Logo() {
    return (
        <section className={styles.containerLogo}>
            <div className={styles.dimensionImage}>
                <Link href='/' className={styles.titleLogo}>Team Lare</Link>
            </div>
        </section>
    )
}
