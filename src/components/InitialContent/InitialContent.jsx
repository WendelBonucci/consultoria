import React from 'react'
import styles from './InitialContent.module.css'
import Image from 'next/image'
import Link from 'next/link'

export default function InitialContent() {
    const dt_description = [
        { title: 'Lareska Sampaio', text: 'Consultoria online simples e eficiente, com acompanhamento de qualidade e foco nos melhores resultados para meus alunos.', link: 'Saiba mais' }
    ]

    return (
        <section className={styles.InitialContent}>
            <div className={styles.divisionContent}>
                <div className={styles.containerDescription}>
                    {dt_description.map((text, index) => (
                        <div key={index}>
                            <h1 className={styles.titleInitial}>{text.title}</h1>
                            <p className={styles.descriptionInitial}>{text.text}</p>
                            <Link href='' className={styles.Link}>{text.link}</Link>
                        </div>
                    ))}
                </div>

                <div className={styles.containerImage}>
                    <div className={styles.boxImage}>
                        <Image
                            width={400}
                            height={400}
                            priority
                            src='/lare.jpeg'
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
