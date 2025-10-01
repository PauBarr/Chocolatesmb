import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Asegúrate de importar Link
import '../styles/Blog.css';

const Blog = () => {
  const [recetas, setRecetas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecetas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/recetas');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setRecetas(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecetas();
  }, []);

  if (loading) {
    return (
      <main className="blog-container">
        <h2>Cargando Tips y Recetas...</h2>
        <p>Un momento, estamos buscando información deliciosa.</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="blog-container">
        <h2>Error al Cargar Contenido</h2>
        <p>Lo sentimos, no pudimos cargar los tips y recetas. Error: {error}</p>
      </main>
    );
  }

  return (
    <main className="blog-container">
      <h2>Tips y Recetas Sin TACC</h2>
      <p className="blog-intro">Compartimos consejos, historias y recetas fáciles para facilitar tu vida sin gluten.</p>

      <div className="blog-grid">
        {recetas.length > 0 ? (
          recetas.map(receta => (
            <div key={receta.id} className="blog-post-card">
              <img
                src={receta.url_foto || '/imagenes/placeholder_receta.jpg'} // Usa tu imagen placeholder si no hay
                alt={receta.titulo}
                className="blog-post-image"
              />
              <div className="blog-post-info">
                <h3>{receta.titulo}</h3>
                <p>{receta.descripcion_corta}</p>
                {/* Aquí podrías añadir un Link para ver el post completo */}
                <Link to={`/blog/${receta.id}`} className="read-more-button">Leer más</Link>
              </div>
            </div>
          ))
        ) : (
          <p>No hay tips o recetas disponibles en este momento. ¡Pronto subiremos más!</p>
        )}
      </div>
    </main>
  );
};

export default Blog;