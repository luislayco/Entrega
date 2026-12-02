import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { CarritoContext } from '../../context/CarritoContext';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

export const ProductoDetallePage = () => {
  const { id } = useParams();
  const { agregarAlCarrito } = useContext(CarritoContext);
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        const docRef = doc(db, 'productos', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error('Error al cargar detalle:', error);
      } finally {
        setCargando(false);
      }
    };
    obtenerProducto();
  }, [id]);

  if (cargando) return <p style={{ textAlign: 'center', padding: '40px' }}>Cargando producto...</p>;
  if (!producto) return <p style={{ textAlign: 'center', padding: '40px' }}>Producto no encontrado.</p>;

  const imagenSrc =
    producto.imagen && producto.imagen.trim() !== ''
      ? producto.imagen
      : 'https://placehold.co/600x400/f1f5f9/64748b?text=Sin+Imagen';

  return (
    <div style={{ maxWidth: '860px', margin: '30px auto', padding: '24px', background: '#fff', borderRadius: '14px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
      <Link to="/productos" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#2563eb', fontWeight: '600', marginBottom: '20px', textDecoration: 'none' }}>
        <ArrowLeft size={18} /> Volver al Catálogo
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px', alignItems: 'center' }}>
        <img
          src={imagenSrc}
          alt={producto.nombre}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/600x400/f1f5f9/64748b?text=Imagen+no+disponible';
          }}
          style={{ width: '100%', height: '320px', objectFit: 'cover', borderRadius: '12px', border: '1px solid #e2e8f0' }}
        />

        <div>
          <span style={{ fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', color: '#64748b' }}>
            {producto.categoria || 'General'}
          </span>
          <h1 style={{ margin: '8px 0 12px', fontSize: '2rem' }}>{producto.nombre}</h1>
          <p style={{ fontSize: '1.8rem', fontWeight: '800', color: '#2563eb', marginBottom: '16px' }}>
            ${producto.precio}
          </p>
          <p style={{ color: '#475569', lineHeight: '1.6', marginBottom: '24px' }}>
            {producto.descripcion}
          </p>

          <button
            onClick={() => agregarAlCarrito(producto, 1)}
            style={{
              background: '#10b981',
              color: '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <ShoppingCart size={20} /> Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  );
};