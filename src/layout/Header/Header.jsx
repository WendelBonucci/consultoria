"use client";
import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import s from "@/app/site.module.css";

const links = [["Início","/#home"],["Sobre","/#about"],["Resultados","/#results"],["Consultoria","/#consulting"]];
export default function Header() {
  const [open,setOpen] = useState(false);
  return <header className={s.header}><div className={s.wrap + " " + s.headerInner} onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}><Link className={s.brand} href="/" onClick={()=>setOpen(false)}>TEAM<span>LARE.</span></Link><button type="button" className={s.menu} aria-label={open?"Fechar menu":"Abrir menu"} aria-expanded={open} aria-controls="nav-principal" onClick={()=>setOpen(v=>!v)}>{open?<FiX aria-hidden="true" />:<FiMenu aria-hidden="true" />}</button><nav id="nav-principal" aria-label="Navegação principal" className={s.nav+(open?" "+s.open:"")}>{links.map(([name,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{name}</Link>)}<Link className={s.btn} href="/contact" onClick={()=>setOpen(false)}>Contato</Link></nav></div></header>;
}
