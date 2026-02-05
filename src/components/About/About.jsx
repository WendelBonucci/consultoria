"use client"
import { useEffect } from 'react'
import styles from './About.module.css'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Image from 'next/image'

export default function About() {
    useEffect(() => {
        Aos.init({
            duration: 700,
            easing: 'ease-in-out',
            once: true,
        })
    }, [])

    const dt_text = [
        {
            title: 'Sobre Mim',
            description: `Olá, tudo bem? Me chamo Lareska Sampaio e atualmente sou treinadora. 
            
            Ajudo você a alcançar os melhores resultados possíveis por meio de orientações de alimentação, treinos e organização de rotinas.

            Possuo um grupo exclusivo onde eu e minhas alunas mantemos contato diário e constante, garantindo acompanhamento próximo e suporte contínuo.    
            
            Estou em formação para me tornar nutricionista e conto com amplo conhecimento adquirido também pela minha experiência em lojas de suplementos e manipulados.`,
        }
    ]

    return (
        <section className={styles.About}>
            <div className={styles.contentAbout}>
                <div className={styles.containerImage}>
                    <Image
                        width={400}
                        height={590}
                        src='/larej.jpeg'
                        className={styles.image}
                        data-aos="fade-right"
                        data-aos-delay={100}
                    />
                </div>
                <div className={styles.containerDescription}>
                    {dt_text.map((text, index) => (
                        <div key={index}
                            data-aos="fade-left"
                            data-aos-delay={100}
                        >
                            <h1 className={styles.titleAbout}>{text.title}</h1>
                            <p className={styles.descriptionAbout}>{text.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
