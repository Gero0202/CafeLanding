'use client'

import { motion } from "framer-motion";
import styles from "@/app/css/footer.module.css";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer
      className={styles.footer}
      // initial={{ opacity: 0, y: 30 }}
      // whileInView={{ opacity: 1, y: 0 }}
      // transition={{ duration: 1, ease: "easeOut" }}
      // viewport={{ once: true }}
    >
      <h2 className={styles.logo}>MOOD</h2>
      <p className={styles.text}>© 2025 MOOD Coffee. Hecho con aroma y diseño.</p>

      <div className={styles.socials}>
        <p >
          <FaInstagram />
        </p>
        <p >
          <FaFacebook />
        </p>
        <p >
          <FaTwitter />
        </p>
      </div>
    </motion.footer>
  );
}
