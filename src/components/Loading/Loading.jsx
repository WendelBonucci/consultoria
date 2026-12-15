"use client";
import { useEffect, useState } from "react";
import styles from "./Loading.module.css";

export function LoadingContent({ initial = false }) {
  return <div className={initial ? styles.overlay : styles.route} role="status" aria-live="polite">
    <div className={styles.inner}>
      <div className={styles.ring} aria-hidden="true" />
      <span className={styles.brand}>TEAM<span>LARE.</span></span>
      <span className={styles.caption}>Carregando...</span>
    </div>
  </div>;
}

export default function Loading() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const finish = () => setVisible(false);
    const timer = window.setTimeout(finish, 1800);
    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  return visible ? <LoadingContent initial /> : null;
}
