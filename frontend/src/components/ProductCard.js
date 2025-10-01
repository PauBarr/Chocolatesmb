import React from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  // Ahora usamos la URL de la foto que viene del backend
  // Si product.url_foto no existe, usa una imagen de placeholder (asegúrate de tenerla en public/imagenes/)
  const imageUrl = product.url_foto || '/imagenes/placeholder_producto.jpg';

  return (
    <div className="product-card">
      <img src={imageUrl} alt={product.nombre} className="product-image" />
      <div className="product-info">
        <h3>{product.nombre}</h3>
        <p className="product-ingredients">{product.ingredientes_clave}</p>
        <div className="product-icons">
          {product.sin_lactosa && <span className="icon" title="Sin Lactosa">🥛</span>}
          {product.vegano && <span className="icon" title="Vegano">🌱</span>}
          {product.se_puede_congelar && <span className="icon" title="Se puede congelar">❄️</span>}
          <span className="icon" title="Sin Gluten">🌾</span>
        </div>
        <div className="product-extra-info">
          {product.rinde && <p>Rinde: {product.rinde}</p>}
          {product.cuando_encargar && <p>Encargar: {product.cuando_encargar}</p>}
        </div>
        <button className="whatsapp-button">
          <a href={`https://wa.me/?text=¡Hola! Quiero consultar por ${product.nombre} - ${product.ingredientes_clave}`} target="_blank" rel="noopener noreferrer">
            Consultar por WhatsApp
          </a>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;