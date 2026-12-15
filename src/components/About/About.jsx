import Image from "next/image";
import s from "@/app/site.module.css";

export default function About() {
  return <section className={s.section} id="about"><div className={s.wrap + " " + s.split}><div className={s.portrait}><Image src="/larej.jpeg" alt="Lareska Sampaio, responsável pela Team Lare" width={500} height={600} sizes="(max-width: 720px) 100vw, 45vw" /></div><div><p className={s.eyebrow}>Quem está por trás</p><h2>Olá, sou a <span className={s.accent}>Lareska.</span></h2><p className={s.copy}>Acredito que consistência, organização e acompanhamento fazem a diferença na evolução de cada pessoa. Na Team Lare, mantenho contato próximo com os alunos por meio de um grupo exclusivo de suporte.</p><p className={s.copy}>Estou em formação para me tornar nutricionista e tenho experiência no segmento de suplementos e manipulados. Meu objetivo é ajudar você a construir uma rotina fitness mais consciente e sustentável.</p></div></div></section>;
}
