import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/Products.css';

function Products() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const categoria = searchParams.get('categoria');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/productos');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setAllProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (categoria) {
      const productosFiltrados = allProducts.filter(
        (product) => product.categoria === categoria
      );
      setFilteredProducts(productosFiltrados);
    } else {
      setFilteredProducts(allProducts);
    }
  }, [categoria, allProducts]);

  if (loading) {
    return (
      <main>
        <h2>Cargando Productos...</h2>
        <p>Un momento, estamos preparando algo delicioso.</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <h2>Error al Cargar Productos</h2>
        <p>Lo sentimos, no pudimos cargar las delicias. Intenta de nuevo más tarde o contáctanos.</p>
        <p>Error: {error}</p>
      </main>
    );
  }

  return (
    <main>
      <h2>Nuestro Catálogo de Delicias</h2>
      <p>Explora nuestras opciones sin gluten, hechas con pasión.</p>

      <div className="category-buttons">
        <Link to="/productos" className="category-btn">Ver Todo</Link>
        <Link to="/productos?categoria=tortas" className="category-btn">Tortas y Postres</Link>
        <Link to="/productos?categoria=panes_y_bizcochos" className="category-btn">Panes y Bizcochos</Link>
        <Link to="/productos?categoria=galletitas" className="category-btn">Galletitas</Link>
        <Link to="/productos?categoria=pizzas_y_empanadas" className="category-btn">Pizzas y Empanadas</Link>
        <Link to="/productos?categoria=pastas" className="category-btn">Pastas</Link>
        <Link to="/productos?categoria=platos_salados" className="category-btn">Platos Salados</Link>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>
            No hay productos disponibles en este momento para la categoría
            {categoria ? ` '${categoria}'` : ''}.
          </p>
        )}
      </div>
    </main>
  );
}

export default Products;