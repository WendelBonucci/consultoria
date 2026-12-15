import Image from "next/image";
import Link from "next/link";
import s from "@/app/site.module.css";
import { FiArrowUpRight } from "react-icons/fi";

export default function InitialContent() {
  return <section className={s.hero} id="home"><div className={s.wrap + " " + s.heroGrid}>
    <div><p className={s.eyebrow}>Team Lare • Consultoria online</p><h1>Construa sua <span className={s.accent}>melhor versão.</span></h1><p className={s.lead}>Acompanhamento próximo, organização da rotina e foco na sua evolução. Conheça a consultoria de Lareska Sampaio e encontre o seu próximo passo.</p><div className={s.actions}><Link className={s.btn} href="/contact">Quero conhecer a consultoria <FiArrowUpRight aria-hidden="true" /></Link><Link className={s.secondary} href="#results">Ver resultados</Link></div><div className={s.tags}><span>Acompanhamento online</span><span>Suporte próximo</span></div></div>
    <div className={s.heroPhoto}><Image src="/lare.jpeg" alt="Lareska Sampaio" width={600} height={690} sizes="(max-width: 720px) 100vw, 45vw" priority /><div className={s.photoLabel}>Lareska Sampaio<small>Team Lare</small></div></div>
  </div></section>;
}
