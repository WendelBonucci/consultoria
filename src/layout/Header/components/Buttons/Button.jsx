import React from 'react'
import styles from './Button.module.css'
import Link from 'next/link'

export default function Button() {
    return (
        <section className={styles.containerBtn}>
            <Link href='/contact' className={styles.linkBtn}>Resultados</Link>
            <Link href='/contact' className={styles.linkBtn}>Contato</Link>
        </section>
    )
}