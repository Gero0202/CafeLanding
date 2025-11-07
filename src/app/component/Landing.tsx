'use client'

import styles from "@/app/css/landing.module.css"
import { Link as ScrollLink } from 'react-scroll';
import { motion } from 'framer-motion';

export default function Landing() {
    return (
        <section className={styles.hero}>
      <motion.h2
        className={styles.logo}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        MOOD
      </motion.h2>

      <motion.div
        className={styles.texts}
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.2 } },
        }}
      >
        <motion.h1
          className={styles.title}
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.98 },
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7 } },
          }}
        >
          <span>Café hecho para</span>
          <span>disfrutar el momento.</span>
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
          }}
        >
          Inspirado en lo simple. Creado con pasión.
        </motion.p>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
          }}
        >
          <ScrollLink to="products" smooth duration={700} offset={0} className={styles.cta}>
            Conocé nuestros productos ☕
          </ScrollLink>
        </motion.div>
      </motion.div>
    </section>
    )
}