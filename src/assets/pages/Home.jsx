import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <h1>Bienvenido a Mi Tienda Online</h1>
      <p style={{ margin: '16px 0 28px', color: '#64748b' }}>
        Explorá nuestro catálogo actualizado con los mejores productos.
      </p>
      <Link to="/productos">
        <button className="btn-primary">Ver Catálogo</button>
      </Link>
    </div>
  );
};