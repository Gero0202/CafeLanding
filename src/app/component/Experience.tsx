'use client'

import { motion } from "framer-motion";
import styles from "@/app/css/experience.module.css";

export default function Experience() {
  return (
    <section className={styles.experienceSection}>
      <div className={styles.overlay} />

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2 className={styles.title}>Más que café, una experiencia sensorial.</h2>
        <p className={styles.subtitle}>
          Diseñamos cada detalle para que el tiempo se detenga.
        </p>
      </motion.div>
    </section>
  );
}
