import Form from "./Form/Form";
import s from "@/app/site.module.css";

export const metadata = { title: "Contato", description: "Entre em contato com a equipe Team Lare e conheça a consultoria online.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <section className={s.contact}><div className={s.wrap + " " + s.split}><div><p className={s.eyebrow}>Vamos conversar</p><h1>Comece sua <span className={s.accent}>jornada.</span></h1><p className={s.lead}>Envie seu nome, telefone e uma mensagem. A equipe entrará em contato para explicar os serviços e condições da consultoria.</p><div className={s.actions}><a className={s.secondary} href="mailto:Lareskasampaio@outlook.com">Enviar e-mail diretamente</a></div></div><Form /></div></section>;
}
