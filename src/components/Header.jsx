import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Header.module.css";

export default function Header({ valorDaBusca, aoMudarBusca }) {
  return (
    <header className={styles.appHeader}>
      <div className={styles.headerContainer}>
        {/* Título e Ícone */}
        <div className={styles.appTitleGroup}>
          <span className={styles.appIcon}>🍔</span>
          {/* Link para a Home/Lista */}
          <Link to="/" className={styles.appTitleLink}>
            <h1 className={styles.appTitle}>Meu App de Produtos</h1>
          </Link>
        </div>

        <nav className={styles.navMenu}>
          <Link to="/" className={styles.navLink}>
            Ver Lista
          </Link>
          <Link to="/create" className={styles.navLink}>
            Cadastrar Produto
          </Link>
        </nav>

        <div className={styles.searchBar}>
          <input
            type="text"
            name="search"
            placeholder="Buscar produtos (Pizza, Salada...)"
            value={valorDaBusca}
            onChange={aoMudarBusca}
            className={styles.searchInput}
          />
          <button className={styles.searchButton}>🔍</button>
        </div>
      </div>
    </header>
  );
}
