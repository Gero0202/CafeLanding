'use client'

import { motion } from "framer-motion";
import styles from "@/app/css/products.module.css";

const products = [
  {
    name: "Blend Intenso",
    description: "Aromas de cacao y madera.",
    image: "./cafe1.jpg"
  },
  {
    name: "Montaña Suave",
    description: "Notas florales y balance perfecto.",
    image: "./cafe2.jpg"
  },
  {
    name: "Golden Roast",
    description: "Tostado medio, sabor dulce.",
    image: "./cafe3.jpg"
  },
  {
    name: "Valle Verde",
    description: "Esencia fresca con toque herbal.",
    image: "./cafe5.jpg"
  },
  {
    name: "Rojo Intenso",
    description: "Sabor fuerte con matices a frutos rojos.",
    image: "./cafe4.jpg"
  },
  {
    name: "Cumbre Dorada",
    description: "Aromas dulces con final cremoso.",
    image: "./cafe6.jpg"
  }
];

export default function Products() {
  return (
    <section id="products" className={styles.productsSection}>
      <h2 className={styles.title}>Nuestras Variedades</h2>
      <div className={styles.grid}>
        {products.map((p, i) => (
          <motion.div
            key={i}
            className={styles.card}
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className={styles.imageWrapper}>
              <img src={p.image} alt={p.name} className={styles.image} />
            </div>
            <div className={styles.content}>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.description}>{p.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
