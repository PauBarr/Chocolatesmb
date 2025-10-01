import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Importamos el nuevo componente Header
import Header from './components/Header';
import Footer from './components/Footer'; // ¡Asegúrate de que esta línea esté presente!

// Importamos los componentes de cada página
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Map from './pages/Map'; // ¡NUEVO IMPORT DEL COMPONENTE MAPA!


// Componente principal de la aplicación
function App() {
  return (
    <Router>
      {/* El Header se mostrará en todas las páginas */}
      <Header />

      {/* Routes define las rutas de tu aplicación */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Products />} />
        <Route path="/sobre-mi" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/mapa" element={<Map />} /> {/* ¡NUEVA RUTA PARA EL MAPA! */}
      </Routes>

      {/* El Footer se mostrará en todas las páginas */}
      <Footer />
    </Router>
  );
}

export default App;