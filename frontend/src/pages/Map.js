import React from 'react';
import '../styles/Map.css'; // Crearemos este CSS para el mapa

function Map() {
  // Aquí está el código del iframe que obtuviste de Google My Maps
  // ¡Asegúrate de pegar aquí la URL LARGA y ESPECÍFICA de tu mapa personalizado!
  const mapIframe = {
    __html: `
      <iframe 
        src="https://www.google.com/maps/d/u/0/embed?mid=17BgCL1HqZpN31rPG2nVyKGR7wVFBMjk&ehbc=2E312F" width="640" height="480"
        style="border:0;" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    `
  };

  return (
    <main className="map-page-container">
      <h2>Encuéntranos en el Mapa</h2>
      <p>Explora nuestras ubicaciones y puntos de interés en Veinticinco de Mayo.</p>

      <div className="map-wrapper">
        {/* Usamos dangerouslySetInnerHTML para renderizar el iframe */}
        <div dangerouslySetInnerHTML={mapIframe} />
      </div>
      <p className="map-note">Este mapa interactivo te ayudará a ubicarnos y conocer más nuestra ciudad.</p>
    </main>
  );
}

export default Map;