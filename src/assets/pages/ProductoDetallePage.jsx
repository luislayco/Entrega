import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export const ProductoDetallePage = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    fetch('/productos.json')
      .then((res) => res.json())
      .then((data) => {
        const encontrado = data.find((p) => p.id === id);
        setProducto(encontrado);
      });
  }, [id]);

  if (!producto) return <p>Cargando producto...</p>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '400px' }}>
      <h2>{producto.nombre}</h2>
      <p><strong>Categoría:</strong> {producto.categoria}</p>
      <p><strong>Descripción:</strong> {producto.descripcion}</p>
      <h3>Precio: ${producto.precio}</h3>
    </div>
  );
};