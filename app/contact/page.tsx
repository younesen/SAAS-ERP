"use client"; // Enable client-side rendering

import React, { useEffect, useState } from 'react';
import { Section } from "../../content/models/content.types";
import styles from './contact.module.scss'; // Import the SCSS module

const Contact = ({ section }: { section?: Section }) => {
    const defaultSection = {
        title: { def: "Contactez-nous" },
        subtitle: { def: "Nous sommes ici pour vous aider." },
        callToActions: [
            { text: { def: "Envoyer" } },
            { text: { def: "Essai gratuit" } },
            { text: { def: "Prendre rendez-vous" } }
        ]
    };

    const currentSection = section || defaultSection; // Use default if section is undefined
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        requestType: 'free-trial'
    });

    const [formSubmitted, setFormSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle form submission logic here
        setFormSubmitted(true);
    };
// proposer par younes chara

    {/*  useEffect(()=> {
        let userInfo = JSON.parse(localStorage.getItem("USER_INFO") || '{user: {}}').user;
        formData.email= userInfo.email;
        formData.name = userInfo.displayName;
        setFormData({...formData});

    }, [])*/}

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem("USER_INFO") || '{"user": {}}').user;
        if (userInfo) {
            setFormData(prevState => ({
                ...prevState,
                email: userInfo.email || '',
                name: userInfo.displayName || ''
            }));
        }
    }, []);

    if (formSubmitted) {
        return (
            <div className={styles['success-message']}>
                <div className={styles['message-box']}>
                    <h2>Merci !</h2>
                    <p>Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.</p>
                </div>
            </div>
        );
    }

    return (
        <section id="contact" className={styles['contact-section']}>
            <div className={styles['contact-container']}>
                <h2>{currentSection.title.def}</h2>
                <p>{currentSection.subtitle.def}</p>
                <form onSubmit={handleSubmit}>
                    <div className={styles['form-group']}>
                        <label htmlFor="name">Nom</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles['form-group']}>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles['form-group']}>
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={4}
                        ></textarea>
                    </div>

                    <div className={styles['form-group']}>
                        <label htmlFor="requestType">Que souhaitez-vous ?</label>
                        <select
                            id="requestType"
                            name="requestType"
                            value={formData.requestType}
                            onChange={handleChange}
                        >
                            <option value="free-trial">{currentSection.callToActions[1].text?.def}</option>
                            <option value="appointment">{currentSection.callToActions[2].text?.def}</option>
                        </select>
                    </div>

                    <button type="submit">
                        {currentSection.callToActions[0].text?.def}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
