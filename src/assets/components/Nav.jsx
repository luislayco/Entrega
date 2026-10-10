import React from 'react';
import { Link } from 'react-router-dom';

export const Nav = () => {
  return (
    <nav style={{ padding: '10px', backgroundColor: '#3b4049', textAlign: 'center' }}>
      <Link to="/" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Inicio</Link>
      <Link to="/productos" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Productos</Link>
      <Link to="/carrito" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Carrito</Link>
    </nav>
  );
};