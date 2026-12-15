"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { FiSend } from "react-icons/fi";
import s from "@/app/site.module.css";

const empty = { name: "", phone: "", message: "", website: "" };
const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_3wx8sjj";
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_9lx1l7b";
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "FZeqF3nb_av6BaiBt";
export default function Form() {
  const [data,setData] = useState(empty);
  const [loading,setLoading] = useState(false);
  const [status,setStatus] = useState("");
  const pending = useRef(false);
  const change = e => {setData(prev=>({...prev,[e.target.name]:e.target.value}));setStatus("");};
  async function submit(e) {
    e.preventDefault();
    if(pending.current)return;
    const name=data.name.trim(),phone=data.phone.trim(),message=data.message.trim();
    const digits=phone.replace(/\D/g,"");
    if(data.website){setStatus("Não foi possível enviar a mensagem.");return;}
    if(name.length<2||name.length>100||digits.length<10||digits.length>15||message.length<5||message.length>2000){setStatus("Confira o nome, o telefone e a mensagem antes de enviar.");return;}
    pending.current=true;setLoading(true);setStatus("");
    try{
      await emailjs.send(service,template,{name,phone,message},{publicKey,blockHeadless:true,limitRate:{id:"team-lare-contact",throttle:30000}});
      setStatus("Mensagem enviada. A equipe entrará em contato.");setData(empty);
    }catch(error){setStatus(error?.status===429?"Aguarde alguns segundos antes de enviar novamente.":"Não foi possível enviar. Tente novamente ou entre em contato por e-mail.");}
    finally{pending.current=false;setLoading(false);}
  }
  return <form className={s.form} onSubmit={submit}><h2>Envie sua mensagem</h2><div className={s.field}><label htmlFor="name">Nome completo</label><input id="name" name="name" autoComplete="name" value={data.name} onChange={change} required minLength={2} maxLength={100} disabled={loading} /></div><div className={s.field}><label htmlFor="phone">Telefone</label><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={data.phone} onChange={change} placeholder="(85) 99999-9999" required maxLength={25} disabled={loading} /></div><div className={s.field}><label htmlFor="message">Mensagem</label><textarea id="message" name="message" value={data.message} onChange={change} required minLength={5} maxLength={2000} disabled={loading} /></div><div className={s.honeypot} aria-hidden="true"><label htmlFor="website">Deixe este campo vazio</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={change} /></div><p className={s.disclaimer}>Use o formulário apenas para contato. Não envie informações de saúde ou documentos. Leia nossa <Link href="/privacidade">política de privacidade</Link>.</p>{status&&<p className={s.status} role="status" aria-live="polite">{status}</p>}<button className={s.btn} type="submit" disabled={loading}>{loading?"Enviando...":"Enviar mensagem"} <FiSend aria-hidden="true" /></button></form>;
}
