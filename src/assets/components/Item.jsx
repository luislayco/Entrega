import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CarritoContext } from '../../context/CarritoContext';
import { Eye, PlusCircle } from 'lucide-react';

export const Item = ({ producto }) => {
  const { agregarAlCarrito } = useContext(CarritoContext);

  const imagenSrc =
    producto.imagen && producto.imagen.trim() !== ''
      ? producto.imagen
      : 'https://placehold.co/400x300/f1f5f9/64748b?text=Sin+Imagen';

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '14px',
        padding: '18px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        border: '1px solid #f1f5f9',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px'
      }}
    >
      <div>
        <div
          style={{
            width: '100%',
            height: '190px',
            borderRadius: '10px',
            overflow: 'hidden',
            background: '#f8fafc',
            marginBottom: '14px'
          }}
        >
          <img
            src={imagenSrc}
            alt={producto.nombre}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x300/f1f5f9/64748b?text=Imagen+no+disponible';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#64748b'
          }}
        >
          {producto.categoria || 'General'}
        </span>

        <h3 style={{ margin: '6px 0 8px', fontSize: '1.25rem', color: '#0f172a' }}>
          {producto.nombre}
        </h3>

        <p style={{ fontSize: '1.5rem', fontWeight: '800', color: '#2563eb', margin: 0 }}>
          ${producto.precio}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
        <Link to={`/producto/${producto.id}`} style={{ flex: 1 }}>
          <button
            style={{
              width: '100%',
              background: '#f1f5f9',
              color: '#1e293b',
              border: 'none',
              padding: '10px',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Eye size={16} /> Detalle
          </button>
        </Link>

        <button
          onClick={() => agregarAlCarrito(producto, 1)}
          style={{
            flex: 1,
            background: '#10b981',
            color: '#fff',
            border: 'none',
            padding: '10px',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <PlusCircle size={16} /> Agregar
        </button>
      </div>
    </div>
  );
};