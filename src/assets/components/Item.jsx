import React from 'react';
import { Link } from 'react-router-dom';

export const Item = ({ producto }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '200px' }}>
      <h3>{producto.nombre}</h3>
      <p>Precio: \${producto.precio}</p>
      <Link to={`/producto/${producto.id}`}>
        <button style={{ padding: '8px', cursor: 'pointer' }}>Ver detalle</button>
      </Link>
    </div>
  );
};