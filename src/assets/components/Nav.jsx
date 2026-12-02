import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, LogIn, ShieldCheck } from 'lucide-react';
import { CarritoContext } from '../../context/CarritoContext';
import { AuthContext } from '../../context/AuthContext';

export const Nav = () => {
  const { totalUnidades } = useContext(CarritoContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Error al cerrar sesión", error);
    }
  };

  const estiloEnlace = ({ isActive }) => ({
    margin: '0 12px',
    color: isActive ? '#60a5fa' : '#f8fafc',
    textDecoration: 'none',
    fontWeight: isActive ? '700' : '500',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px'
  });

  return (
    <nav style={{ padding: '14px 24px', backgroundColor: '#0f172a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <NavLink to="/" style={estiloEnlace}>Inicio</NavLink>
        <NavLink to="/productos" style={estiloEnlace}>Catálogo</NavLink>
        {user?.email === 'admin@gmail.com' && (
          <NavLink to="/admin" style={estiloEnlace}>
            <ShieldCheck size={18} /> Gestión Productos
          </NavLink>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <NavLink
          to="/carrito"
          style={({ isActive }) => ({
            ...estiloEnlace({ isActive }),
            backgroundColor: 'rgba(37, 99, 235, 0.2)',
            padding: '6px 12px',
            borderRadius: '8px'
          })}
        >
          <ShoppingCart size={18} /> Carrito ({totalUnidades})
        </NavLink>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{user.email}</span>
            <button onClick={handleLogout} className="btn-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 12px' }}>
              <LogOut size={16} /> Salir
            </button>
          </div>
        ) : (
          <NavLink to="/login" style={estiloEnlace}>
            <LogIn size={18} /> Iniciar Sesión
          </NavLink>
        )}
      </div>
    </nav>
  );
};