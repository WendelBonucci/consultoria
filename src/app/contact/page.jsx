import Form from "./Form/Form";
import s from "@/app/site.module.css";
import styles from "./Contact.module.css";
import { FiArrowDown, FiMail } from "react-icons/fi";

export const metadata = { title: "Contato", description: "Entre em contato com a equipe Team Lare e conheça a consultoria online.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <>
    <section className={styles.hero} aria-labelledby="contact-title">
      <div className={s.wrap + " " + styles.heroContent}>
        <p className={s.eyebrow}>Team Lare • Contato</p>
        <h1 id="contact-title">Comece sua <span className={s.accent}>jornada.</span></h1>
        <p className={s.lead}>O primeiro passo para evoluir é uma conversa. Conheça nossa consultoria e descubra como podemos acompanhar você.</p>
        <a className={s.btn} href="#formulario">Fale com a equipe <FiArrowDown aria-hidden="true" /></a>
      </div>
    </section>
    <section className={styles.contactPage} id="formulario" aria-labelledby="contact-form-title">
      <div className={s.wrap + " " + s.split}>
        <div>
          <p className={s.eyebrow}>Vamos conversar</p>
          <h2 id="contact-form-title" className={styles.title}>Estamos aqui para <span className={s.accent}>ajudar.</span></h2>
          <p className={s.copy}>Envie seu nome, telefone e uma mensagem. A equipe entrará em contato para explicar os serviços e condições da consultoria.</p>
          <div className={s.actions}><a className={s.secondary} href="mailto:Lareskasampaio@outlook.com"><FiMail aria-hidden="true" /> Enviar e-mail diretamente</a></div>
        </div>
        <Form />
      </div>
    </section>
  </>;
}
