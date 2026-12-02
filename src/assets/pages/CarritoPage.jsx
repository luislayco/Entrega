import React, { useContext } from 'react';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CarritoContext } from '../../context/CarritoContext';

export const CarritoPage = () => {
  const {
    carrito,
    incrementarCantidad,
    decrementarCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
    totalPrecio
  } = useContext(CarritoContext);

  if (carrito.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <ShoppingBag size={48} style={{ color: '#94a3b8', marginBottom: '12px' }} />
        <h2>Tu carrito está vacío</h2>
        <p style={{ color: '#64748b' }}>Visitá el catálogo para agregar productos.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Carrito de Compras</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        {carrito.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 20px',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              backgroundColor: '#fff',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div>
              <h3>{item.nombre}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Precio unitario: ${item.precio}</p>
              <p style={{ marginTop: '4px', color: '#2563eb' }}><strong>Subtotal: ${item.precio * item.cantidad}</strong></p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn-secondary"
                onClick={() => decrementarCantidad(item.id)}
                disabled={item.cantidad <= 1}
                style={{ padding: '6px 10px', display: 'inline-flex', alignItems: 'center' }}
              >
                <Minus size={16} />
              </button>
              <span style={{ fontWeight: 'bold', minWidth: '24px', textAlign: 'center' }}>
                {item.cantidad}
              </span>
              <button
                className="btn-secondary"
                onClick={() => incrementarCantidad(item.id)}
                style={{ padding: '6px 10px', display: 'inline-flex', alignItems: 'center' }}
              >
                <Plus size={16} />
              </button>
              <button
                className="btn-danger"
                onClick={() => eliminarDelCarrito(item.id)}
                style={{ marginLeft: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Trash2 size={16} /> Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', padding: '24px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'right' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.4rem' }}>Total Final: <span style={{ color: '#2563eb' }}>${totalPrecio}</span></h3>
        <button
          className="btn-secondary"
          onClick={vaciarCarrito}
          style={{ marginRight: '12px' }}
        >
          Vaciar Carrito
        </button>
        <button
          className="btn-success"
          onClick={() => {
            alert('¡Compra finalizada con éxito!');
            vaciarCarrito();
          }}
        >
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};