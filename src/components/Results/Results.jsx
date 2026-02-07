"use client"
import { useEffect } from 'react'
import styles from './Results.module.css'
import Image from 'next/image'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import Aos from 'aos'
import 'aos/dist/aos.css'

export default function Results() {
    useEffect(() => {
        Aos.init({
            duration: 700,
            easing: 'ease-in-out',
            once: true,
        })

        Aos.refresh()
    }, [])

    const dt_result = [
        {
            id: 1,
            image: '/carla.jpeg',
            title: 'Ana Carla',
            description: 'A aluna Ana Carla, em um projeto de 4 meses, conquistou um resultado surpreendente: redução significativa de gordura corporal, maior definição muscular e, além da estética, desenvolveu consciência corporal, aumento de mobilidade e aprendizado sólido sobre treinamento.',
            alt: 'clr-slid-1'
        },
        {
            id: 2,
            image: '/weverton.jpeg',
            title: 'Weverson',
            description: 'O aluno Weverton iniciou o projeto apresentando um alto percentual de gordura, especialmente na região abdominal. Após uma análise detalhada da sua alimentação, estruturamos um treino e uma dieta totalmente personalizados. Em apenas 3 meses, alcançamos um resultado expressivo, com perda significativa de gordura, aumento de definição muscular e desenvolvimento de consciência corporal.',
            alt: 'wvt-slid-2'
        },
        {
            id: 3,
            image: '/welisson.jpeg',
            title: 'Welisson',
            description: 'Welisson entrou em contato solicitando minha ajuda e, logo no início, realizamos uma análise completa para identificar os principais pontos que precisavam ser melhorados. Em apenas 1 mês de acompanhamento, já foi possível notar um resultado incrível: redução significativa do percentual de gordura, além de ganho de definição e maior consciência corporal.',
            alt: 'wls-slid-3'
        },
    ]

    return (
        <section className={styles.Results} id='results'>
            <h1 className={styles.titleResults}>Resultados</h1>
            <article className={styles.contentResult}>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={24}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    className={styles.containerSlider}
                >
                    {dt_result.map((item) => (
                        <SwiperSlide key={item.id} className={styles.Slider}>
                            <div className={styles.divisionContent}>
                                <div
                                    className={styles.contentLeft}
                                    data-aos="fade-left"
                                    data-aos-delay={100}
                                >
                                    <Image
                                        width={300}
                                        height={300}
                                        src={item.image}
                                        className={styles.imageSlide}
                                    />
                                </div>
                                <div
                                    className={styles.contentRight}
                                    data-aos="fade-right"
                                    data-aos-delay={100}
                                >
                                    <h1 className={styles.titleSlide}>{item.title}</h1>
                                    <p className={styles.descriptionSlide}>{item.description}</p>
                                    <a href='files/teamlare.pdf' download className={styles.linkSlide}>Baixar PDF</a>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </article>
        </section>
    )
}
