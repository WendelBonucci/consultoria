"use client";
import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import "swiper/css";
import s from "@/app/site.module.css";

const results = [
  { name: "Ana Carla", image: "/carla.jpeg", time: "4 meses", text: "Evolução na definição muscular, mobilidade e consciência corporal." },
  { name: "Weverton", image: "/weverton.jpeg", time: "3 meses", text: "Evolução na composição corporal e maior consciência corporal." },
  { name: "Welisson", image: "/welisson.jpeg", time: "1 mês", text: "Evolução na definição e na consciência corporal durante o acompanhamento." },
];

export default function Results() {
  const [swiper, setSwiper] = useState(null);
  const [index, setIndex] = useState(0);
  return <section className={s.section} id="results"><div className={s.wrap}><p className={s.eyebrow}>Histórias de evolução</p><h2>Resultados de quem <span className={s.accent}>escolheu evoluir.</span></h2><p className={s.copy}>Conheça experiências de alunos da Team Lare.</p><div className={s.slider}><Swiper modules={[A11y]} onSwiper={setSwiper} onSlideChange={(instance) => setIndex(instance.realIndex)} spaceBetween={20} slidesPerView={1} a11y={{enabled:true}}>{results.map(item => <SwiperSlide key={item.name}><article className={s.result}><div className={s.resultPhoto}><Image src={item.image} alt={"Registro de evolução de " + item.name} width={600} height={600} sizes="(max-width: 720px) 100vw, 45vw" /></div><div><p className={s.eyebrow}>{item.time} de acompanhamento</p><h3>{item.name}</h3><p className={s.copy}>{item.text}</p></div></article></SwiperSlide>)}</Swiper></div><div className={s.controls}><button aria-label="Resultado anterior" disabled={index===0} onClick={()=>swiper?.slidePrev()}><FiArrowLeft aria-hidden="true" /></button><span aria-live="polite">{index+1} / {results.length}</span><button aria-label="Próximo resultado" disabled={index===results.length-1} onClick={()=>swiper?.slideNext()}><FiArrowRight aria-hidden="true" /></button></div><p className={s.disclaimer}>Resultados individuais variam. Não há garantia de resultados iguais para todas as pessoas.</p></div></section>;
}
