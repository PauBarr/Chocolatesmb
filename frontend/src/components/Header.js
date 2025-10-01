import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <header className="main-header">
      <nav className="main-nav">
        {/* LOGO */}
        <Link to="/" className="header-logo-link">
          <img src="/imagenes/logo.png" alt="Logo de Mi Marca Sin TACC" className="header-logo" />
        </Link>

        {/* Ícono de hamburguesa para móvil */}
        <button className="hamburger-menu" onClick={toggleMobileMenu}>
          ☰
        </button>

        {/* Menú de Navegación (visible en desktop, desplegable en móvil) */}
        <ul className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <li><Link to="/" onClick={() => setIsMobileMenuOpen(false)}>INICIO</Link></li>
          {/* Elemento de menú con desplegable */}
          <li className="dropdown">
            <Link to="/productos" onClick={() => setIsMobileMenuOpen(false)}>PRODUCTOS <span className="arrow-down">▼</span></Link>
            <ul className="dropdown-content">
              <li><Link to="/productos?categoria=tortas_postres" onClick={() => setIsMobileMenuOpen(false)}>Tortas y Postres</Link></li>
              <li><Link to="/productos?categoria=panes_y_bizcochos" onClick={() => setIsMobileMenuOpen(false)}>Panes y Bizcochos</Link></li>
              <li><Link to="/productos?categoria=galletitas" onClick={() => setIsMobileMenuOpen(false)}>Galletitas</Link></li>
              <li><Link to="/productos?categoria=pizzas_y_empanadas" onClick={() => setIsMobileMenuOpen(false)}>Pizzas y Empanadas</Link></li>
              <li><Link to="/productos?categoria=pastas" onClick={() => setIsMobileMenuOpen(false)}>Pastas</Link></li>
              <li><Link to="/productos?categoria=platos_salados" onClick={() => setIsMobileMenuOpen(false)}>Platos Salados</Link></li>
              <li><Link to="/productos" onClick={() => setIsMobileMenuOpen(false)}>Ver Todo</Link></li>
            </ul>
          </li>
          <li><Link to="/blog" onClick={() => setIsMobileMenuOpen(false)}>TIPS</Link></li>
          <li><Link to="/mapa" onClick={() => setIsMobileMenuOpen(false)}>MAPA</Link></li>
          <li><Link to="/contacto" onClick={() => setIsMobileMenuOpen(false)}>CONTACTO</Link></li>
        </ul>

        {/* Iconos de la derecha: Buscador y WhatsApp */}
        <div className="nav-icons">
          <button className="icon-button search-button" onClick={toggleSearch}>
            🔍
          </button>
          <a
            href="https://wa.me/?text=¡Hola! Quisiera consultar sobre sus productos sin gluten."
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button whatsapp-header-button"
          >
            📱
          </a>
        </div>
      </nav>

      {/* Buscador overlay/modal (se muestra si isSearchOpen es true) */}
      {isSearchOpen && (
        <div className="search-overlay">
          <div className="search-bar-container">
            <input type="text" placeholder="Buscar productos, recetas..." className="search-input-overlay" />
            <button className="search-overlay-button">Buscar</button>
            <button className="close-search" onClick={toggleSearch}>✕</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;