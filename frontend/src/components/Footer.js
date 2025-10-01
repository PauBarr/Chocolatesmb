import React from 'react';
import { Link } from 'react-router-dom'; // Para los enlaces si los añadimos
import '../styles/Footer.css'; // Importa el CSS para el Footer

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-section about-us">
          <h3>Delicias Sin TACC</h3>
          <p>Comida sin gluten hecha con amor y sin riesgos. Delicias artesanales para cuidar tu bienestar.</p>
          <div className="social-icons">
            {/* Reemplaza # por tus URLs de redes sociales reales */}
            <a href="https://www.instagram.com/tu_perfil_instagram" target="_blank" rel="noopener noreferrer">📸</a>
            <a href="https://wa.me/?text=¡Hola! Quiero consultarles algo." target="_blank" rel="noopener noreferrer">💬</a>
            {/* Puedes añadir más iconos de redes sociales aquí */}
          </div>
        </div>

        <div className="footer-section quick-links">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/blog">Tips</Link></li>
            <li><Link to="/mapa">Mapa</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-section contact-info">
          <h3>Contacto</h3>
          <p>📍 [Tu dirección o ciudad, ej. Veinticinco de Mayo, Buenos Aires]</p>
          <p>📞 [Tu número de teléfono, ej. +54 9 11 1234-5678]</p>
          <p>📧 [Tu email, ej. info@tumarca.com]</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Creado por Chocolates MB. Todos los derechos reservados.</p> {/* Texto de copyright modificado */}
      </div>
    </footer>
  );
};

export default Footer;