"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import s from "@/app/site.module.css";
import styles from "./Header.module.css";

const links = [["Início","/#home"],["Sobre","/#about"],["Resultados","/#results"],["Consultoria","/#consulting"]];

export default function Header() {
  const drawer = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 721px)");
    const onResize = () => { if (media.matches && drawer.current?.open) drawer.current.close(); };
    media.addEventListener("change", onResize);
    return () => media.removeEventListener("change", onResize);
  }, []);

  function openMenu() {
    if (!drawer.current?.open) {
      drawer.current?.showModal();
      document.documentElement.classList.add(styles.lock);
      trigger.current?.setAttribute("aria-expanded", "true");
    }
  }

  function closeMenu() { drawer.current?.close(); }

  function onClose() {
    document.documentElement.classList.remove(styles.lock);
    trigger.current?.setAttribute("aria-expanded", "false");
    if (trigger.current?.getClientRects().length) trigger.current.focus({ preventScroll: true });
  }

  useEffect(() => () => document.documentElement.classList.remove(styles.lock), []);

  return <header className={s.header}>
    <div className={s.wrap + " " + s.headerInner}>
      <Link className={s.brand} href="/">TEAM<span>LARE.</span></Link>
      <nav aria-label="Navegação principal" className={s.nav}>{links.map(([name,href])=><Link key={href} href={href}>{name}</Link>)}<Link className={s.btn} href="/contact">Contato</Link></nav>
      <button ref={trigger} type="button" className={s.menu} aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu-lateral" onClick={openMenu}><FiMenu aria-hidden="true" /></button>
    </div>
    <dialog ref={drawer} id="menu-lateral" className={styles.drawer} aria-label="Menu de navegação" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget){const rect=e.currentTarget.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeMenu();}}}>
      <div className={styles.top}><Link className={s.brand} href="/" onClick={closeMenu}>TEAM<span>LARE.</span></Link><button type="button" className={styles.close} aria-label="Fechar menu" onClick={closeMenu} autoFocus><FiX aria-hidden="true" /></button></div>
      <nav className={styles.drawerNav} aria-label="Navegação móvel">{links.map(([name,href])=><Link key={href} href={href} onClick={closeMenu}>{name}</Link>)}<Link className={s.btn} href="/contact" onClick={closeMenu}>Contato</Link></nav>
    </dialog>
  </header>;
}
