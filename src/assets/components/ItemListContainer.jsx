import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { db } from '../../services/firebase';
import { Item } from './Item';

export const ItemListContainer = ({ greeting }) => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 6;

  useEffect(() => {
    setLoading(true);
    const productosRef = collection(db, 'productos');

    getDocs(productosRef)
      .then((snapshot) => {
        const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setProductos(docs);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError('Error al conectar con la base de datos.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const productosFiltrados = productos.filter((prod) =>
    prod.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosPaginados = productosFiltrados.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

  if (loading) return <p style={{ textAlign: 'center', padding: '40px' }}>Cargando productos del catálogo...</p>;
  if (error) return <p style={{ textAlign: 'center', padding: '40px', color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>{greeting}</h2>

      <div style={{ margin: '20px 0', position: 'relative', maxWidth: '400px' }}>
        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
        <input
          type="text"
          placeholder="Buscar producto por nombre..."
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPaginaActual(1);
          }}
          style={{ width: '100%', paddingLeft: '38px' }}
        />
      </div>

      {productosPaginados.length === 0 ? (
        <p>No se encontraron productos coincidentes.</p>
      ) : (
        <div className="products-grid">
          {productosPaginados.map((prod) => (
            <Item key={prod.id} producto={prod} />
          ))}
        </div>
      )}

      {totalPaginas > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '32px' }}>
          <button
            className="btn-secondary"
            disabled={paginaActual === 1}
            onClick={() => setPaginaActual(paginaActual - 1)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            <ChevronLeft size={16} /> Anterior
          </button>
          <span style={{ fontWeight: '600' }}>Página {paginaActual} de {totalPaginas}</span>
          <button
            className="btn-secondary"
            disabled={paginaActual === totalPaginas}
            onClick={() => setPaginaActual(paginaActual + 1)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            Siguiente <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};