"use client";
import { useState } from 'react'
import styles from './Form.module.css'
import emailjs from '@emailjs/browser'
import { FiSend, FiUser, FiMail, FiMessageSquare } from 'react-icons/fi'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'

export default function Form() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: '',
    })

    const [isLoading, setIsLoading] = useState(false)
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        if (statusMessage.text) {
            setStatusMessage({ type: '', text: '' })
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true)
        setStatusMessage({ type: '', text: '' })

        emailjs
            .send(
                "service_3wx8sjj",
                "template_9lx1l7b",
                formData,
                "FZeqF3nb_av6BaiBt"
            )
            .then(
                (result) => {
                    setStatusMessage({
                        type: 'success',
                        text: 'Mensagem enviada com sucesso! Entrarei em contato em breve.'
                    })
                    setFormData({ name: "", phone: "", message: "" })
                    setIsLoading(false)
                },
                (error) => {
                    setStatusMessage({
                        type: 'error',
                        text: 'Erro ao enviar mensagem. Tente novamente.'
                    })
                    console.error(error)
                    setIsLoading(false)
                }
            )
    }

    const formInfo = {
        title: 'Entre em Contato!',
        text: 'Informe seu nome, telefone e a mensagem nos campos ao lado. Nosso time entrará em contato com você para conversarmos sobre como podemos te ajudar na sua jornada de evolução corporal.'
    }

    return (
        <section className={styles.FormContent} id="contact">
            <div className={styles.containerForm}>
                <div className={styles.textForm}>
                    <h2 className={styles.formTitle}>{formInfo.title}</h2>
                    <p className={styles.formDescription}>{formInfo.text}</p>

                    <div className={styles.contactInfo}>
                        <div className={styles.infoItem}>
                            <div className={styles.iconWrapper}>
                                <FiMail />
                            </div>
                            <div className={styles.boxEmail}>
                                <h4 className={styles.subtitleEmail}>Email</h4>
                                <p className={styles.descriptionEmail}>Lareskasampaio@outlook.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.CardForm}>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>
                                <FiUser className={styles.labelIcon} />
                                Nome
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={styles.input}
                                placeholder="Seu nome completo"
                                required
                                disabled={isLoading}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="phone" className={styles.label}>
                                <FiMail className={styles.labelIcon} />
                                Telefone
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className={styles.input}
                                placeholder="(11) 99999-9999"
                                required
                                disabled={isLoading}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.label}>
                                <FiMessageSquare className={styles.labelIcon} />
                                Mensagem
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className={`${styles.input} ${styles.textarea}`}
                                placeholder="Escreva sua mensagem aqui..."
                                rows="6"
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {statusMessage.text && (
                            <div className={`${styles.statusMessage} ${styles[statusMessage.type]}`}>
                                {statusMessage.text}
                            </div>
                        )}

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <AiOutlineLoading3Quarters className={styles.loadingIcon} />
                                    Enviando...
                                </>
                            ) : (
                                <>
                                    <FiSend />
                                    Enviar Mensagem
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}