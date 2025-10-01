import React from 'react';
import '../styles/About.css';

function About() {
  return (
    <main className="about-container">
      <h2>Nuestra Historia</h2>
      <p className="about-intro">Conoce a la persona detrás de cada deliciosa creación y nuestra pasión por la vida sin TACC.</p>

      <div className="about-content">
        <div className="about-image-section">
          <img
            src="/imagenes/foto_pau.jpg" // <--- ¡AQUÍ VA TU FOTO PERSONAL! Asegúrate que esté en public/imagenes/
            alt="Pau, creadora de Delicias Sin TACC"
            className="profile-photo"
          />
          <p className="image-caption">¡Hola! Soy Pau, la apasionada creadora de estas delicias.</p>
        </div>

        <div className="about-text-section">
          <h3>Mi Camino Sin TACC</h3>
          <p>
            Desde que descubrí mi celiaquía, la cocina se transformó de una pasión en una misión. Entendí de primera mano los desafíos de encontrar alimentos seguros y, sobre todo, ¡deliciosos! Esta experiencia personal me impulsó a crear recetas que no solo fueran libres de gluten, sino que también superaran en sabor y textura a sus versiones tradicionales.
          </p>
          <p>
            Cada producto que sale de mi cocina es el resultado de incontables horas de experimentación, amor y un profundo respeto por tu bienestar. Me obsesiono con la calidad de los ingredientes, la limpieza del espacio de trabajo y, por supuesto, con el toque mágico que hace que cada bocado sea una experiencia inolvidable.
          </p>
          <h3>Nuestra Filosofía</h3>
          <p>
            En Delicias Sin TACC, creemos que comer rico y seguro no debería ser un lujo, sino un derecho. Nos comprometemos a ofrecerte opciones artesanales que te permitan disfrutar de la comida sin preocupaciones, perfectas para compartir con familiares y amigos, celíacos o no. Nuestra meta es que cada cliente sienta la calidez y el cuidado que ponemos en cada preparación.
          </p>
        </div>
      </div>

      <section className="about-values">
        <h3>Nuestros Pilares</h3>
        <div className="values-grid">
          <div className="value-item">
            <h4>Calidad Asegurada</h4>
            <p>Ingredientes seleccionados y procesos certificados para tu tranquilidad.</p>
          </div>
          <div className="value-item">
            <h4>Sabor Insuperable</h4>
            <p>Recetas innovadoras que deleitan el paladar de todos.</p>
          </div>
          <div className="value-item">
            <h4>Pasión y Dedicación</h4>
            <p>Amor por lo que hacemos, reflejado en cada detalle.</p>
          </div>
          <div className="value-item">
            <h4>Comunidad</h4>
            <p>Queremos ser parte de tu vida sin TACC, apoyándote y ofreciéndote lo mejor.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;