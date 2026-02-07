"use client"
import { useState, useEffect, useCallback, useRef } from 'react'
import styles from './SideBar.module.css'
import Link from 'next/link'
import { FiX } from 'react-icons/fi'

export default function SideBar() {
  const [isOpen, setIsOpen] = useState();
  const sidebarRef = useRef(null);
  const buttonRef = useRef(null);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        closeMenu()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, closeMenu])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const SideLinks = [
    {
      title: 'Inicio',
      href: '/#home'
    },
    {
      title: 'Sobre',
      href: '/#about'
    },
    {
      title: 'Resultados',
      href: '/#results'
    },
    {
      title: 'Consultoria',
      href: '/#consulting'
    },
    { title: 'Contato', href: '/contact' },
  ]

  return (
    <section className={styles.sectionSideBar}>
      <button
        ref={buttonRef}
        className={`${styles.Menu} ${isOpen ? styles.active : ""}`}
        onClick={toggleMenu}
        aria-label='Abrir menu'
        aria-expanded={isOpen}
      >
        <span className={styles.menuSpan}></span>
        <span className={styles.menuSpan}></span>
        <span className={styles.menuSpan}></span>
      </button>

      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayActive : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        ref={sidebarRef}
        className={`${styles.containerSideBar} ${isOpen ? styles.openBox : ""}`}
        aria-label='Menu lateral'
      >
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>Menu</h2>
        </div>

        <nav className={styles.contentNav}>
          {SideLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className={styles.navLink}
              onClick={closeMenu}
            >
              {link.title}
            </Link>
          ))}
        </nav>
      </aside>
    </section>
  )
}
