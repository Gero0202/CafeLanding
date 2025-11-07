'use client';

import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import styles from '@/app/css/about.module.css';

export default function About() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [controls, inView]);

  return (
    <section id="about" className={styles.about} ref={ref}>
      <motion.div
        className={styles.imageContainer}
        initial={{ opacity: 0, x: -80 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
        }}
      >
        <img src="/manoscafe.jpg" alt="Manos moliendo café" className={styles.image} />
      </motion.div>

      <motion.div
        className={styles.textContainer}
        initial={{ opacity: 0, x: 80 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2, ease: 'easeOut' } },
        }}
      >
        <h2 className={styles.title}>Hecho con calma. Servido con arte.</h2>
        <p className={styles.paragraph}>
          En MOOD creemos que el café no es solo una bebida, sino una pausa. 
          Cada grano se selecciona con cuidado, se muele con tiempo y se sirve con intención. 
          Nuestra filosofía es simple: ofrecer una experiencia auténtica, donde el aroma, 
          el sabor y el momento se encuentren en equilibrio perfecto.
        </p>
      </motion.div>
    </section>
  );
}
