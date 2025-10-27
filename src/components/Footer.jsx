import React from "react";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.appFooter}>
      <div className={styles.footerContainer}>
        <div className={styles.footerLinks}>
          <a href="/">Início</a>
          <a href="/sobre">Sobre Nós</a>
          <a href="/contato">Contato</a>
        </div>

        <div className={styles.copyrightText}>
          &copy; {currentYear} Meu App de Produtos. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  );
}
