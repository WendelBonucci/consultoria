import Link from "next/link";
import { FiCalendar, FiMessageCircle, FiTarget, FiArrowUpRight } from "react-icons/fi";
import s from "@/app/site.module.css";

const features = [
  { icon: FiTarget, title: "Foco na evolução", text: "Acompanhamento voltado aos seus objetivos e à construção de hábitos." },
  { icon: FiCalendar, title: "Organização da rotina", text: "Estruture sua jornada fitness de acordo com sua realidade." },
  { icon: FiMessageCircle, title: "Suporte próximo", text: "Contato com a equipe e participação no grupo exclusivo de alunos." },
];
export default function Consulting() {
  return <section className={s.section} id="consulting"><div className={s.wrap}><p className={s.eyebrow}>Como funciona</p><h2>Uma rotina com <span className={s.accent}>propósito.</span></h2><p className={s.copy}>Saiba mais sobre o acompanhamento e converse com a equipe para entender os serviços, valores e condições.</p><div className={s.features}>{features.map(({icon:Icon,title,text})=><article className={s.card} key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div><div className={s.cta}><h2>Seu próximo passo começa aqui.</h2><p className={s.copy}>Entre em contato para conhecer a consultoria e receber as informações completas.</p><div className={s.actions}><Link className={s.btn} href="/contact">Falar com a equipe <FiArrowUpRight aria-hidden="true" /></Link><a className={s.secondary} href="/files/teamlare.pdf" download>Baixar apresentação (PDF)</a><Link className={s.secondary} href="https://www.instagram.com/limasamp_/" target="_blank" rel="noopener noreferrer">Instagram <FiArrowUpRight aria-hidden="true" /></Link></div></div><div className={s.faq}><h2>Perguntas frequentes</h2><details><summary>O acompanhamento é online?</summary><p>Sim. A Team Lare oferece consultoria online e contato por meio do grupo de alunos.</p></details><details><summary>Como conhecer os valores e condições?</summary><p>Envie uma mensagem pela página de contato para receber informações atualizadas diretamente da equipe.</p></details><details><summary>Os resultados são iguais para todos?</summary><p>Não. A evolução depende de fatores individuais, da rotina e da adesão ao acompanhamento.</p></details></div></div></section>;
}
