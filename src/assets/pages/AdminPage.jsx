import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { PlusCircle, Edit, Trash2, Image as ImageIcon } from 'lucide-react';

export const AdminPage = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editandoId, setEditandoId] = useState(null);

  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    categoria: '',
    imagen: '',
    descripcion: ''
  });

  const productosCollection = collection(db, 'productos');

  const obtenerProductos = async () => {
    setCargando(true);
    try {
      const data = await getDocs(productosCollection);
      setProductos(data.docs.map((documento) => ({ ...documento.data(), id: documento.id })));
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) return alert('El nombre es obligatorio.');
    if (Number(form.precio) <= 0) return alert('El precio debe ser mayor a 0.');
    if (form.descripcion.trim().length < 10) return alert('La descripción debe tener al menos 10 caracteres.');

    const datosProducto = {
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      categoria: form.categoria.trim() || 'General',
      imagen: form.imagen.trim(),
      descripcion: form.descripcion.trim()
    };

    try {
      if (editandoId) {
        const productoDoc = doc(db, 'productos', editandoId);
        await updateDoc(productoDoc, datosProducto);
        setEditandoId(null);
      } else {
        await addDoc(productosCollection, datosProducto);
      }
      setForm({ nombre: '', precio: '', categoria: '', imagen: '', descripcion: '' });
      obtenerProductos();
    } catch (error) {
      console.error('Error al guardar producto:', error);
      alert('No se pudo guardar el producto.');
    }
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setForm({
      nombre: prod.nombre || '',
      precio: prod.precio || '',
      categoria: prod.categoria || '',
      imagen: prod.imagen || '',
      descripcion: prod.descripcion || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelar = () => {
    setEditandoId(null);
    setForm({ nombre: '', precio: '', categoria: '', imagen: '', descripcion: '' });
  };

  const handleEliminar = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de eliminar "${nombre}"?`)) return;
    try {
      await deleteDoc(doc(db, 'productos', id));
      obtenerProductos();
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ marginBottom: '24px' }}>Panel de Administración (CRUD)</h1>

      <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', marginBottom: '32px' }}>
        <h2 style={{ marginBottom: '16px', fontSize: '1.25rem' }}>
          {editandoId ? 'Editar Producto' : 'Agregar Nuevo Producto'}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre del producto"
            value={form.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="precio"
            placeholder="Precio (ej. 2500)"
            value={form.precio}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="categoria"
            placeholder="Categoría (ej. Hogar, Electrónica)"
            value={form.categoria}
            onChange={handleChange}
          />
          <input
            type="url"
            name="imagen"
            placeholder="URL de la imagen (https://...)"
            value={form.imagen}
            onChange={handleChange}
          />
          <textarea
            name="descripcion"
            placeholder="Descripción del producto (mínimo 10 caracteres)"
            rows="3"
            value={form.descripcion}
            onChange={handleChange}
            required
          />

          <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
            <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusCircle size={18} />
              {editandoId ? 'Actualizar Producto' : 'Guardar Producto'}
            </button>
            {editandoId && (
              <button type="button" onClick={handleCancelar} style={{ background: '#e2e8f0', color: '#1e293b', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <h2 style={{ marginBottom: '16px' }}>Productos Cargados ({productos.length})</h2>

      {cargando ? (
        <p>Cargando inventario...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {productos.map((prod) => (
            <div
              key={prod.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#fff',
                padding: '14px 18px',
                borderRadius: '10px',
                boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
                gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {prod.imagen ? (
                  <img
                    src={prod.imagen}
                    alt={prod.nombre}
                    style={{ width: '52px', height: '52px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                ) : (
                  <div style={{ width: '52px', height: '52px', borderRadius: '8px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                    <ImageIcon size={22} />
                  </div>
                )}
                <div>
                  <strong style={{ display: 'block', fontSize: '1.05rem' }}>{prod.nombre}</strong>
                  <span style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    ${prod.precio} · {prod.categoria}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleEditar(prod)}
                  style={{ background: '#eff6ff', color: '#2563eb', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}
                >
                  <Edit size={16} /> Editar
                </button>
                <button
                  onClick={() => handleEliminar(prod.id, prod.nombre)}
                  style={{ background: '#fef2f2', color: '#dc2626', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}
                >
                  <Trash2 size={16} /> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};