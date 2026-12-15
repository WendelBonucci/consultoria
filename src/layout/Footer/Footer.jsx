import Link from "next/link";
import s from "@/app/site.module.css";

export default function Footer() {
  return <footer className={s.footer}><div className={s.wrap + " " + s.footerInner}><span>© 2026 Team Lare · Lareska Sampaio</span><Link href="/privacidade">Política de privacidade</Link><Link href="https://www.instagram.com/limasamp_/" target="_blank" rel="noopener noreferrer">Instagram</Link><span>Desenvolvido por <Link href="https://portfoliowendelldev.vercel.app/" target="_blank" rel="noopener noreferrer">Wendell Bonucci</Link></span></div></footer>;
}
