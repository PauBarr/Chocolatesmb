import React from 'react';
import '../styles/Contact.css';

function Contact() {
  // Código de formulario para el futuro
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Mensaje enviado!');
  // };

  return (
    <main className="contact-container">
      <h2>Contáctanos</h2>
      <p className="contact-intro">¿Tenés alguna pregunta o querés hacer un pedido? ¡Escribime y te cuento más!</p>

   

        <div className="contact-info-section">
          <h3>Nuestro contacto</h3>
          <div className="contact-icons">
            <a href="https://wa.me/?text=¡Hola! Quiero consultarles algo." target="_blank" rel="noopener noreferrer">
              <span className="icon-circle whatsapp-icon">💬</span> WhatsApp
            </a>
            <a href="https://www.instagram.com/tu_perfil_instagram" target="_blank" rel="noopener noreferrer">
              <span className="icon-circle instagram-icon">📸</span> Instagram
            </a>
            <a href="mailto:tuemail@example.com">
              <span className="icon-circle email-icon">📧</span> tuemail@example.com
            </a>
          </div>

          {/* Hemos eliminado la sección de mapa de aquí */}
        </div>
     
    </main>
  );
}

export default Contact;