"use client"
import { useEffect } from 'react'
import styles from './Consulting.module.css'
import Link from 'next/link'
import Image from 'next/image'
import Aos from 'aos'
import 'aos/dist/aos.css'


export default function Consulting() {
    useEffect(() => {
        Aos.init({
            duration: 700,
            easing: 'ease-in-out',
            once: true,
        })

        Aos.refresh()
    }, [])

    const dt_text = [
        {
            title: 'Faça parte da nossa Consultoria Online e transforme seus resultados.',
            description: `
            Não perca tempo! Viva a experiência de ter um acompanhamento profissional, com um atendimento humanizado, educado e totalmente dedicado a entender suas dores e transformar, dia após dia, o seu sonho de conquistar um corpo mais saudável e estético em realidade.
            
            Nossa consultoria foi criada para te ajudar com treinos personalizados, orientações alimentares e contato direto com um time focado, dedicado e preparado para te motivar e incentivar a evoluir todos os dias.`,
            link: 'Instagram Profissional'
        }
    ]

    return (
        <section className={styles.Consulting} id='consulting'>
            <h1
                className={styles.titleConsulting}
                data-aos="fade-up"
                data-aos-delay={80}>Consultoria Online!!</h1>
            {dt_text.map((text, index) => (
                <div
                    key={index}
                    className={styles.boxDescription}
                    data-aos="fade-right"
                    data-aos-delay={100}>
                    <h1 className={styles.titleDescription}>{text.title}</h1>
                    <p className={styles.description}>{text.description}</p>
                    <Link href='https://www.instagram.com/limasamp_/' target='_blank'>{text.link}</Link>
                </div>
            ))}
        </section>
    )
}