import React from 'react'
import styles from './Contact.module.css'
import Form from './Form/Form'

export default function Page() {
    return (
        <section className={styles.contactPage}>
            <Form />
        </section>
    )
}