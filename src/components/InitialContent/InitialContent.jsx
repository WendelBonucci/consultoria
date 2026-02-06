"use client"
import { useEffect } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
import styles from './InitialContent.module.css'
import Image from 'next/image'
import Link from 'next/link'

export default function InitialContent() {
    useEffect(() => {
        Aos.init({
            duration: 700,
            easing: 'ease-in-out',
            once: true,
        })
    }, [])

    const dt_description = [
        {
            title: 'Lareska Sampaio',
            text: 'Consultoria online simples e eficiente, com acompanhamento de qualidade e foco nos melhores resultados para meus alunos.',
            link: 'Saiba mais'
        }
    ]

    return (
        <section className={styles.InitialContent} id='home'>
            <div className={styles.divisionContent}>
                <div className={styles.containerDescription}>
                    {dt_description.map((text, index) => (
                        <div
                            key={index}
                            data-aos="fade-right"
                            data-aos-delay={100}
                        >
                            <h1 className={styles.titleInitial}>{text.title}</h1>
                            <p className={styles.descriptionInitial}>{text.text}</p>
                            <Link href="#about" className={styles.Link}>
                                {text.link}
                            </Link>
                        </div>
                    ))}
                </div>

                <div className={styles.containerImage}>
                    <div
                        className={styles.boxImage}
                        data-aos="fade-left"
                        data-aos-delay={100}
                    >
                        <Image
                            width={400}
                            height={400}
                            priority
                            src="/lare.jpeg"
                            alt="Foto de Lareska Sampaio"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
