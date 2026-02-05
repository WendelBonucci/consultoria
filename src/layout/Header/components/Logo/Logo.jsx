import React from 'react'
import styles from './Logo.module.css'
import Image from 'next/image'
import Link from 'next/link'

export default function Logo() {
    return (
        <section className={styles.containerLogo}>
            <div className={styles.dimensionImage}>
                <Link href='/'>
                    <Image
                        width={100}
                        height={100}
                        src='/ls.png'
                        className={styles.imageLogo}
                        priority
                    />
                </Link>
            </div>
        </section>
    )
}
