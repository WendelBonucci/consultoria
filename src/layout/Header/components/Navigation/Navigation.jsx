import React from 'react'
import styles from './Navigation.module.css'
import Link from 'next/link'

export default function Navigation() {
  const dt_links = [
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
  ]

  return (
    <nav className={styles.Navigation}>
      <ul className={styles.listLinks}>
        {dt_links.map((link, index) => (
          <li key={index}><Link href={link.href} className={styles.linkNav}>{link.title}</Link></li>
        ))}
      </ul>
    </nav>
  )
}

