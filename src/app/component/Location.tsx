'use client'

import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import styles from "@/app/css/location.module.css";

export default function Location() {
    return (
        <section className={styles.locationSection}>
            <motion.div
                className={styles.container}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className={styles.mapWrapper}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d18624.22673824393!2d-57.96151355005688!3d-34.92485026715735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2sar!4v1762540372254!5m2!1ses-419!2sar"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

                <div className={styles.info}>
                    <h2 className={styles.title}>Encontranos</h2>

                    <div className={styles.details}>
                        <div className={styles.detail}>
                            <FaMapMarkerAlt className={styles.icon} />
                            <p>Av. 19 Esq. 36, La Plata</p>
                        </div>

                        <div className={styles.detail}>
                            <FaClock className={styles.icon} />
                            <p>Lunes a Domingo — 8:00 a 20:00</p>
                        </div>
                    </div>

                    <p className={styles.text}>
                        Visitá nuestro espacio y viví la experiencia <strong>MOOD Café</strong>.
                    </p>

                    <div className={styles.socials}>
                        <p>
                            <FaInstagram />
                        </p>
                        <p>
                            <FaFacebookF />
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
