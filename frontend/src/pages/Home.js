import React from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

import '../styles/Home.css';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState(null);

  // Array con las URLs de tus imágenes para el carrusel
  // --- ¡IMPORTANTE! Cambia estos nombres a los nombres exactos de tus 3 imágenes ---
  const carouselImages = [
    '/imagenes/carrusel1.png', // Reemplaza con el nombre exacto de tu primera imagen
    '/imagenes/carrusel2.png', // Reemplaza con el nombre exacto de tu segunda imagen
    '/imagenes/carrusel3.png'  // Reemplaza con el nombre exacto de tu tercera imagen
  ];

  // Función para cargar los productos destacados desde el backend
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/productos');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Tomamos solo los primeros 6 productos para mostrar
        setFeaturedProducts(data.slice(0, 6));
      } catch (err) {
        setErrorProducts(err.message);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchFeaturedProducts();
  }, []);


  return (
    <main className="home-container">
      <div className="hero-section">
        {/* CAROUSEL */}
        <Carousel
          showArrows={true}
          showThumbs={false}
          infiniteLoop={true}
          autoPlay={true}
          interval={5000}
          transitionTime={800}
          className="custom-carousel"
        >
          {carouselImages.map((img, index) => (
            <div key={index}>
              <img src={img} alt={`Imagen de carrusel ${index + 1}`} className="carousel-image" />
            </div>
          ))}
        </Carousel>
        <div className="hero-overlay">
          <h1 className="main-slogan">Comida sin gluten hecha con amor y sin riesgos.</h1>
          <p className="sub-slogan">Delicias sin TACC para todos los días, pensadas para tu bienestar y disfrute.</p>
          <div className="action-buttons">
            <Link to="/productos" className="btn btn-primary">Ver productos</Link>
            <a 
              href="https://wa.me/?text=¡Hola! Quiero consultar sobre sus productos sin gluten." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </div>

      

      {/* SECCIÓN DE LAS 6 CARDS DE PRODUCTOS DESTACADOS */}
      <section className="featured-products-section">
        <h3>Nuestras Delicias Destacadas</h3>
        {loadingProducts ? (
          <p>Cargando delicias...</p>
        ) : errorProducts ? (
          <p>Error al cargar productos destacados: {errorProducts}</p>
        ) : featuredProducts.length > 0 ? (
          <div className="product-grid"> {/* Reusamos el estilo de grid de Products.css */}
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p>No hay productos destacados disponibles en este momento.</p>
        )}
      </section>

      {/* NUEVA SECCIÓN: Sobre Mí en la Home */}
      <section className="about-home-section">
        <div className="about-home-content">
          <img 
            src="/imagenes/foto_pau.jpg" // <--- ¡AQUÍ VA TU FOTO PERSONAL! Asegúrate que esté en public/imagenes/
            alt="Pau de Chocolates MB" 
            className="about-home-image" 
          />
          <div className="about-home-text">
            <h3>Sobre Mí - Pau de Chocolates MB</h3>
            <p>
              ¡Hola! Soy Pau, la creadora detrás de Chocolates MB. Desde [menciona algo sobre tu inicio o inspiración], mi pasión por la elaboración de delicias sin gluten ha crecido hasta convertirse en lo que ves aquí... Cada producto es el resultado de incontables horas de experimentación, amor y un profundo respeto por tu bienestar.
            </p>
            <Link to="/sobre-mi" className="btn btn-secondary">Leer más sobre mi historia</Link>
          </div>
        </div>
      </section>
      <hr className="section-divider" /> {/* Opcional: una línea divisoria */}

      {/* NUEVA SECCIÓN: Entendiendo la Celiaquía (Cards Redondas) */}
      <section className="celiac-info-section">
          <h3>Entendiendo la Celiaquía</h3>
          <div className="celiac-info-grid">
              <div className="celiac-info-card">
                  <div className="card-icon">🌾</div> {/* Icono de trigo tachado */}
                  <h4>¿Qué es el Gluten?</h4>
                  <p>El gluten es una proteína presente en el trigo, la cebada y el centeno. Su exclusión es vital para celíacos.</p>
              </div>
              <div className="celiac-info-card">
                  <div className="card-icon">✅</div> {/* Icono de check */}
                  <h4>Nuestros Productos Son Seguros</h4>
                  <p>Elaboramos con estrictos protocolos para evitar la contaminación cruzada y garantizar tu tranquilidad.</p>
              </div>
              <div className="celiac-info-card">
                  <div className="card-icon">💡</div> {/* Icono de bombilla */}
                  <h4>Más Información</h4>
                  <p>Consulta a tu médico o nutricionista. Siempre es bueno estar informado y actualizado.</p>
              </div>
              {/* Puedes añadir más "celiac-info-card" según necesites */}
          </div>
      </section>
      <hr className="section-divider" /> {/* Opcional: otra línea divisoria */}

      {/* Sección "Nuestra Promesa" */}
      <section className="home-features">
        <h3>Nuestra Promesa</h3>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>100% Sin TACC</h4>
            <p>Elaboramos con certificación y cuidado extremo para evitar la contaminación cruzada.</p>
          </div>
          <div className="feature-item">
            <h4>Sabor Irresistible</h4>
            <p>Nuestras recetas son pura pasión para que disfrutes cada bocado sin culpa.</p>
          </div>
          <div className="feature-item">
            <h4>Ingredientes de Calidad</h4>
            <p>Seleccionamos lo mejor para ofrecerte productos nutritivos y deliciosos.</p>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;